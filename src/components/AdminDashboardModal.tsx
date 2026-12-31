import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FolderPlus,
  LayoutGrid,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { DesignCategory, EnquiryRecord, Project, ServiceItem } from '../types/database';

interface AdminDashboardModalProps {
  open: boolean;
  onClose: () => void;
  projects: Project[];
  services: ServiceItem[];
  onRefreshCatalog: () => void;
}

type AdminTab = 'enquiries' | 'projects' | 'categories' | 'services';

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

export function AdminDashboardModal({
  open,
  onClose,
  projects,
  services,
  onRefreshCatalog,
}: AdminDashboardModalProps) {
  const [authEmail, setAuthEmail] = useState('aouk.smr@gmail.com');
  const [authPassword, setAuthPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const [tab, setTab] = useState<AdminTab>('enquiries');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [categories, setCategories] = useState<DesignCategory[]>([]);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // New / Edit Project State
  const [projName, setProjName] = useState('');
  const [projCategory, setProjCategory] = useState('Kitchens');
  const [projPropertyType, setProjPropertyType] = useState('Apartment');
  const [projLocation, setProjLocation] = useState('Hyderabad');
  const [projDesc, setProjDesc] = useState('');
  const [projFeatured, setProjFeatured] = useState(true);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [extraFiles, setExtraFiles] = useState<File[]>([]);
  const [savingProject, setSavingProject] = useState(false);

  // Category Form State
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  useEffect(() => {
    if (!open) return;
    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      const role = user?.app_metadata?.role;
      if (user && role === 'admin') {
        setIsAdmin(true);
        setUserEmail(user.email ?? null);
        void fetchAdminData();
      }
    });
  }, [open]);

  const fetchAdminData = async () => {
    const [enqRes, catRes] = await Promise.all([
      supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100),
      supabase.from('design_categories').select('*').order('display_order', { ascending: true }),
    ]);
    if (enqRes.data) setEnquiries(enqRes.data as EnquiryRecord[]);
    if (catRes.data) setCategories(catRes.data as DesignCategory[]);
  };

  if (!open) return null;

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: authEmail.trim(),
        password: authPassword,
      });
      if (error) throw error;
      if (data.user?.app_metadata?.role !== 'admin') {
        await supabase.auth.signOut();
        throw new Error('This account does not have SMR Modulars Admin permissions.');
      }
      setIsAdmin(true);
      setUserEmail(data.user.email ?? null);
      await fetchAdminData();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAdmin(false);
    setUserEmail(null);
    setAuthPassword('');
  };

  const getPublicStorageUrl = (path?: string | null) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return supabase.storage.from('smr-uploads').getPublicUrl(path).data.publicUrl;
  };

  const uploadAdminImage = async (file: File, folder: string): Promise<string> => {
    const path = `admin-projects/${folder}/${Date.now()}-${sanitizeFileName(file.name)}`;
    const { data, error } = await supabase.storage
      .from('smr-uploads')
      .upload(path, file, { cacheControl: '3600', upsert: false });
    if (error) throw error;
    return supabase.storage.from('smr-uploads').getPublicUrl(data.path).data.publicUrl;
  };

  const handleUpdateEnquiryStatus = async (id: number, status: string, adminNotes?: string | null) => {
    const { error } = await supabase
      .from('enquiries')
      .update({ status, ...(adminNotes !== undefined ? { admin_notes: adminNotes } : {}) })
      .eq('id', id);
    if (!error) {
      setEnquiries((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, status, ...(adminNotes !== undefined ? { admin_notes: adminNotes } : {}) } : row
        )
      );
      setStatusNotice(`Updated enquiry #${id} to ${status}.`);
    }
  };

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!projName.trim() || !coverFile) {
      setStatusNotice('Project name and cover image are required.');
      return;
    }
    setSavingProject(true);
    try {
      const coverUrl = await uploadAdminImage(coverFile, 'covers');
      const beforeUrl = beforeFile ? await uploadAdminImage(beforeFile, 'before') : null;

      const { data: inserted, error } = await supabase
        .from('projects')
        .insert({
          project_name: projName.trim(),
          category: projCategory,
          property_type: projPropertyType,
          location: projLocation.trim() || 'Hyderabad',
          description: projDesc.trim() || 'Bespoke SMR Modulars installation.',
          cover_image: coverUrl,
          before_image: beforeUrl,
          after_image: coverUrl,
          is_featured: projFeatured,
        })
        .select('id')
        .single();

      if (error || !inserted) throw error || new Error('Insert failed');

      const galleryUploads: Array<{
        project_id: number;
        image_url: string;
        image_title: string;
        display_order: number;
      }> = [
        {
          project_id: inserted.id,
          image_url: coverUrl,
          image_title: `${projName.trim()} — Primary View`,
          display_order: 1,
        },
      ];

      for (let i = 0; i < extraFiles.length; i += 1) {
        const extraUrl = await uploadAdminImage(extraFiles[i], 'gallery');
        galleryUploads.push({
          project_id: inserted.id,
          image_url: extraUrl,
          image_title: `${projName.trim()} — Detail ${i + 1}`,
          display_order: i + 2,
        });
      }

      await supabase.from('project_images').insert(galleryUploads);

      setProjName('');
      setProjDesc('');
      setCoverFile(null);
      setBeforeFile(null);
      setExtraFiles([]);
      setStatusNotice(`Added project "${projName.trim()}" successfully.`);
      onRefreshCatalog();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Failed to create project.');
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (id: number) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (!error) {
      setStatusNotice(`Deleted project #${id}.`);
      onRefreshCatalog();
    }
  };

  const handleAddCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const { error } = await supabase.from('design_categories').insert({
      name: newCatName.trim(),
      slug: newCatName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: newCatDesc.trim() || null,
    });
    if (!error) {
      setNewCatName('');
      setNewCatDesc('');
      await fetchAdminData();
    }
  };

  const handleDeleteCategory = async (id: number) => {
    const { error } = await supabase.from('design_categories').delete().eq('id', id);
    if (!error) await fetchAdminData();
  };

  const handleUpdateService = async (service: ServiceItem, nextDesc: string) => {
    const { error } = await supabase
      .from('services')
      .update({ description: nextDesc })
      .eq('id', service.id);
    if (!error) {
      setStatusNotice(`Updated "${service.service_name}".`);
      onRefreshCatalog();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SMR Modulars Admin Dashboard"
      className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <div className="w-full max-w-6xl max-h-[92vh] rounded-2xl bg-[#FAF7F0] border border-gold/30 shadow-2xl flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#1C1917] text-white flex items-center justify-between border-b border-gold/25">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#F0D08A]" />
            <div>
              <h3 className="font-serif font-bold text-lg text-[#F0D08A]">
                SMR Modulars — Owner &amp; Admin Portal
              </h3>
              <p className="text-[11px] text-white/70">
                {isAdmin
                  ? `Signed in as ${userEmail}`
                  : 'Role-protected workspace for projects, media, services, and leads'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin dashboard"
              className="p-1.5 rounded-full text-white/80 hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {!isAdmin ? (
          <div className="p-8 sm:p-12 flex items-center justify-center flex-1">
            <form
              onSubmit={handleLogin}
              className="w-full max-w-md rounded-2xl bg-white border border-gold/25 p-7 shadow-elevated space-y-4"
            >
              <h4 className="font-serif font-bold text-xl text-[#1C1917]">Admin Sign In</h4>
              <p className="text-xs text-[#57534E]">
                Authenticate with your authorized SMR Modulars admin account to manage projects,
                enquiries, uploaded floor plans, and services.
              </p>
              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">Admin Email</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full h-10 rounded-lg border border-gold/30 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full h-10 rounded-lg border border-gold/30 px-3 text-sm"
                />
              </div>
              {authError && <p className="text-xs text-red-700">{authError}</p>}
              <button
                type="submit"
                disabled={authLoading}
                className="btn-accent w-full py-2.5 text-sm cursor-pointer disabled:opacity-60"
              >
                {authLoading ? 'Verifying...' : 'Sign In to Admin Portal'}
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex flex-col">
            {/* Navigation Tabs */}
            <div className="px-6 py-3 bg-white border-b border-gold/20 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'enquiries' as const, label: `Customer Enquiries (${enquiries.length})`, icon: Users },
                  { id: 'projects' as const, label: `Projects (${projects.length})`, icon: LayoutGrid },
                  { id: 'categories' as const, label: 'Categories', icon: FolderPlus },
                  { id: 'services' as const, label: 'Services', icon: CheckCircle2 },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTab(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                        active
                          ? 'bg-[#1C1917] text-[#F0D08A]'
                          : 'bg-[#FAF7F0] text-[#44403C] hover:bg-gold/15'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {statusNotice && (
                <span className="text-xs text-emerald-700 font-medium">{statusNotice}</span>
              )}
            </div>

            {/* Active Tab Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {tab === 'enquiries' && (
                <div className="space-y-3">
                  {enquiries.length === 0 ? (
                    <p className="text-sm text-[#57534E]">No customer enquiries logged yet.</p>
                  ) : (
                    enquiries.map((row) => {
                      const floorUrl = getPublicStorageUrl(row.floor_plan_path);
                      const photoUrl = getPublicStorageUrl(row.room_photo_path);
                      return (
                        <div
                          key={row.id}
                          className="rounded-xl bg-white border border-gold/25 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-serif font-bold text-[#1C1917]">
                                {row.customer_name}
                              </span>
                              <span className="text-xs text-[#57534E]">{row.phone_number}</span>
                              {row.city && (
                                <span className="px-2 py-0.5 rounded-full bg-gold/12 text-[#8C6115] text-[10px] font-medium">
                                  {row.city}
                                </span>
                              )}
                              {row.property_type && (
                                <span className="text-xs text-[#78716C]">{row.property_type}</span>
                              )}
                              {row.budget && (
                                <span className="text-xs font-semibold text-emerald-700">
                                  {row.budget}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#44403C]">
                              {row.service_interest}
                              {row.preferred_date ? ` • Consult Date: ${row.preferred_date}` : ''}
                            </p>
                            {row.message && (
                              <p className="text-xs text-[#78716C]">{row.message}</p>
                            )}
                            <div className="flex flex-wrap gap-3 pt-1">
                              {floorUrl && (
                                <a
                                  href={floorUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                  <span>View Floor Plan</span>
                                </a>
                              )}
                              {photoUrl && (
                                <a
                                  href={photoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                                >
                                  <ExternalLink className="w-3 h-3" />
                                  <span>View Room Photo</span>
                                </a>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <select
                              value={row.status || 'new'}
                              onChange={(e) => void handleUpdateEnquiryStatus(row.id, e.target.value)}
                              aria-label="Update enquiry status"
                              className="h-9 rounded-lg border border-gold/30 bg-[#FAF7F0] px-2.5 text-xs font-semibold"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="consultation_booked">Consult Booked</option>
                              <option value="quoted">Quoted</option>
                              <option value="won">Won</option>
                              <option value="closed">Closed</option>
                            </select>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}

              {tab === 'projects' && (
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  <form
                    onSubmit={handleAddProject}
                    className="lg:col-span-5 rounded-2xl bg-white border border-gold/25 p-5 space-y-3"
                  >
                    <h4 className="font-serif font-bold text-base text-[#1C1917] flex items-center gap-2">
                      <Plus className="w-4 h-4 text-gold" />
                      <span>Add Completed Project</span>
                    </h4>
                    <input
                      type="text"
                      required
                      value={projName}
                      onChange={(e) => setProjName(e.target.value)}
                      placeholder="Project Title *"
                      className="w-full h-9 rounded-lg border border-gold/30 px-3 text-xs"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={projCategory}
                        onChange={(e) => setProjCategory(e.target.value)}
                        className="h-9 rounded-lg border border-gold/30 px-2.5 text-xs"
                      >
                        <option>Living Rooms</option>
                        <option>Kitchens</option>
                        <option>Bedrooms</option>
                        <option>Wardrobes</option>
                        <option>Complete Home Interiors</option>
                      </select>
                      <input
                        type="text"
                        value={projPropertyType}
                        onChange={(e) => setProjPropertyType(e.target.value)}
                        placeholder="Property Type (e.g. 3BHK Apartment)"
                        className="h-9 rounded-lg border border-gold/30 px-3 text-xs"
                      />
                    </div>
                    <input
                      type="text"
                      value={projLocation}
                      onChange={(e) => setProjLocation(e.target.value)}
                      placeholder="Location (e.g. Jubilee Hills, Hyderabad)"
                      className="w-full h-9 rounded-lg border border-gold/30 px-3 text-xs"
                    />
                    <textarea
                      rows={3}
                      value={projDesc}
                      onChange={(e) => setProjDesc(e.target.value)}
                      placeholder="Project description..."
                      className="w-full rounded-lg border border-gold/30 px-3 py-2 text-xs"
                    />
                    <label className="flex items-center gap-2 text-xs text-[#44403C]">
                      <input
                        type="checkbox"
                        checked={projFeatured}
                        onChange={(e) => setProjFeatured(e.target.checked)}
                      />
                      <span>Feature in homepage portfolio</span>
                    </label>

                    <label className="flex items-center gap-2 rounded-lg border border-dashed border-gold/40 px-3 py-2 text-xs cursor-pointer">
                      <Upload className="w-4 h-4 text-gold" />
                      <span>{coverFile ? coverFile.name : 'Upload Cover Photo *'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                          setCoverFile(e.target.files?.[0] ?? null)
                        }
                        className="sr-only"
                      />
                    </label>

                    <label className="flex items-center gap-2 rounded-lg border border-dashed border-gold/40 px-3 py-2 text-xs cursor-pointer">
                      <Upload className="w-4 h-4 text-gold" />
                      <span>{beforeFile ? beforeFile.name : 'Upload Before Site Photo (optional)'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                          setBeforeFile(e.target.files?.[0] ?? null)
                        }
                        className="sr-only"
                      />
                    </label>

                    <label className="flex items-center gap-2 rounded-lg border border-dashed border-gold/40 px-3 py-2 text-xs cursor-pointer">
                      <Upload className="w-4 h-4 text-gold" />
                      <span>
                        {extraFiles.length > 0
                          ? `${extraFiles.length} gallery photos selected`
                          : 'Upload Additional Gallery Photos (optional)'}
                      </span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                          setExtraFiles(Array.from(e.target.files ?? []))
                        }
                        className="sr-only"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={savingProject}
                      className="btn-accent w-full py-2.5 text-xs cursor-pointer disabled:opacity-60"
                    >
                      {savingProject ? 'Uploading & Saving...' : 'Save Project'}
                    </button>
                  </form>

                  <div className="lg:col-span-7 space-y-2.5">
                    {projects.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-xl bg-white border border-gold/20 p-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={p.cover_image}
                            alt={p.project_name}
                            className="w-16 h-12 object-cover rounded-lg shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-serif font-semibold text-sm text-[#1C1917] truncate">
                              {p.project_name}
                            </p>
                            <p className="text-[11px] text-[#78716C]">
                              {p.category} {p.location ? `• ${p.location}` : ''}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDeleteProject(p.id)}
                          aria-label={`Delete ${p.project_name}`}
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'categories' && (
                <div className="grid md:grid-cols-2 gap-6">
                  <form
                    onSubmit={handleAddCategory}
                    className="rounded-2xl bg-white border border-gold/25 p-5 space-y-3"
                  >
                    <h4 className="font-serif font-bold text-base">Add Design Category</h4>
                    <input
                      type="text"
                      required
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      placeholder="Category Name"
                      className="w-full h-10 rounded-lg border border-gold/30 px-3 text-sm"
                    />
                    <input
                      type="text"
                      value={newCatDesc}
                      onChange={(e) => setNewCatDesc(e.target.value)}
                      placeholder="Short description"
                      className="w-full h-10 rounded-lg border border-gold/30 px-3 text-sm"
                    />
                    <button type="submit" className="btn-accent py-2 px-4 text-xs cursor-pointer">
                      Add Category
                    </button>
                  </form>

                  <div className="space-y-2">
                    {categories.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl bg-white border border-gold/20 p-3 flex items-center justify-between"
                      >
                        <div>
                          <p className="font-semibold text-sm text-[#1C1917]">{c.name}</p>
                          {c.description && <p className="text-xs text-[#78716C]">{c.description}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDeleteCategory(c.id)}
                          aria-label={`Delete category ${c.name}`}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'services' && (
                <div className="grid md:grid-cols-2 gap-4">
                  {services.map((s) => (
                    <div
                      key={s.id}
                      className="rounded-xl bg-white border border-gold/25 p-4 space-y-2"
                    >
                      <h5 className="font-serif font-bold text-sm text-[#1C1917]">
                        {s.service_name}
                      </h5>
                      <textarea
                        rows={2}
                        defaultValue={s.description}
                        onBlur={(e) => {
                          if (e.target.value !== s.description) {
                            void handleUpdateService(s, e.target.value);
                          }
                        }}
                        className="w-full rounded-lg border border-gold/30 px-3 py-2 text-xs text-[#44403C]"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
