import React, { useState } from 'react';
import {
  Compass,
  Plus,
  Search,
  Phone,
  Mail,
  ShieldCheck,
  Star,
  MoreVertical,
  Eye,
  Edit2,
  Trash2,
  Loader2,
  Power,
} from 'lucide-react';
import { AdminButton, AdminTableEmptyState } from '@/components/admin/common';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/Table';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/DropdownMenu';
import {
  useGuidesQuery,
  useToggleGuideStatusMutation,
} from '@/hooks/queries/useGuidesQuery';
import type { Guide } from '@/types/guide';
import { GuideFormDrawer } from '../guides/GuideFormDrawer';
import { GuideDetailsDrawer } from '../guides/GuideDetailsDrawer';
import { GuideDeleteModal } from '../guides/GuideDeleteModal';
import { GuideMetricsCards } from '../guides/GuideMetricsCards';

export const GuidesTab: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'inactive'>('all');

  // Drawer / Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGuide, setEditingGuide] = useState<Guide | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewingGuide, setViewingGuide] = useState<Guide | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [guideToDelete, setGuideToDelete] = useState<Guide | null>(null);

  // Query & Mutation
  const { data, isLoading } = useGuidesQuery({
    page,
    limit: 10,
    search: search.trim() || undefined,
    language: selectedLanguage !== 'all' ? selectedLanguage : undefined,
    guideType: selectedType !== 'all' ? selectedType : undefined,
    isActive: selectedStatus === 'all' ? undefined : selectedStatus === 'active',
  });

  const toggleStatusMutation = useToggleGuideStatusMutation();

  const guides = data?.data || [];
  const total = data?.total || 0;

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <GuideMetricsCards guides={guides} total={total} />

      {/* Action Header & Search Filter Console */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <Input
              type="text"
              placeholder="Search guides by name, phone, email, or SLTDA license..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-10 text-xs rounded-xl bg-slate-50 border-slate-200"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedLanguage}
              onChange={(e) => {
                setSelectedLanguage(e.target.value);
                setPage(1);
              }}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 outline-none"
            >
              <option value="all">All Languages</option>
              <option value="English">English</option>
              <option value="German">German</option>
              <option value="French">French</option>
              <option value="Russian">Russian</option>
              <option value="Mandarin">Mandarin</option>
              <option value="Italian">Italian</option>
              <option value="Japanese">Japanese</option>
            </select>

            <select
              value={selectedType}
              onChange={(e) => {
                setSelectedType(e.target.value);
                setPage(1);
              }}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 outline-none"
            >
              <option value="all">All Guide Categories</option>
              <option value="NATIONAL_GUIDE">National Tourist Guide</option>
              <option value="CHAUFFEUR_GUIDE">Chauffeur Guide</option>
              <option value="SITE_GUIDE">Site Specialist Guide</option>
              <option value="SPECIALIST_GUIDE">Wildlife / Trekking Guide</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value as 'all' | 'active' | 'inactive');
                setPage(1);
              }}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-semibold text-slate-700 outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
            </select>

            <AdminButton
              onClick={() => {
                setEditingGuide(null);
                setIsFormOpen(true);
              }}
              icon={<Plus className="w-4 h-4" />}
            >
              Register New Guide
            </AdminButton>
          </div>
        </div>
      </div>

      {/* Guides Data Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/80 border-b border-slate-100">
            <TableRow>
              <TableHead className="text-xs font-extrabold text-[#1F1B26]">Tour Guide</TableHead>
              <TableHead className="text-xs font-extrabold text-[#1F1B26]">SLTDA License & Type</TableHead>
              <TableHead className="text-xs font-extrabold text-[#1F1B26]">Spoken Languages</TableHead>
              <TableHead className="text-xs font-extrabold text-[#1F1B26]">Contact Details</TableHead>
              <TableHead className="text-xs font-extrabold text-[#1F1B26]">Rating & Rate</TableHead>
              <TableHead className="text-xs font-extrabold text-[#1F1B26]">Status</TableHead>
              <TableHead className="text-xs font-extrabold text-[#1F1B26] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="py-12 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Loader2 className="w-6 h-6 animate-spin text-[#8069BF]" />
                    <p className="text-xs font-semibold text-slate-500">Loading licensed tour guides...</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : guides.length === 0 ? (
              <AdminTableEmptyState
                colSpan={7}
                icon={Compass}
                title={
                  search || selectedLanguage !== 'all' || selectedType !== 'all' || selectedStatus !== 'all'
                    ? 'No tour guides found'
                    : 'No tour guides registered'
                }
                description={
                  search || selectedLanguage !== 'all' || selectedType !== 'all' || selectedStatus !== 'all'
                    ? 'No tour guides match your active search or filter criteria.'
                    : 'Register certified national tourist guides, chauffeur guides, and site specialists.'
                }
                onClearFilters={
                  search || selectedLanguage !== 'all' || selectedType !== 'all' || selectedStatus !== 'all'
                    ? () => {
                        setSearch('');
                        setSelectedLanguage('all');
                        setSelectedType('all');
                        setSelectedStatus('all');
                      }
                    : undefined
                }
                action={
                  !search && selectedLanguage === 'all' && selectedType === 'all' && selectedStatus === 'all'
                    ? {
                        label: 'Register New Guide',
                        onClick: () => {
                          setEditingGuide(null);
                          setIsFormOpen(true);
                        },
                        icon: <Plus className="w-4 h-4" />,
                      }
                    : undefined
                }
              />
            ) : (
              guides.map((g) => (
                <TableRow key={g.id} className="hover:bg-slate-50/70 transition">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center overflow-hidden shrink-0 border border-emerald-200">
                        {g.avatar ? (
                          <img src={g.avatar} alt={g.name} className="w-full h-full object-cover" />
                        ) : (
                          <Compass className="w-5 h-5 text-emerald-700" />
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-[#1F1B26]">{g.name}</div>
                        <div className="text-[10px] text-slate-400">{g.experienceYears} yrs experience</div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                        <ShieldCheck className="w-3 h-3" />
                        <span>{g.sltdaLicenseNo || 'SLTDA Licensed'}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                        {g.guideType?.replace('_', ' ')}
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {g.languages && g.languages.length > 0 ? (
                        g.languages.map((lang) => (
                          <span
                            key={lang}
                            className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#8069BF]/10 text-[#8069BF]"
                          >
                            {lang}
                          </span>
                        ))
                      ) : (
                        <span className="text-[10px] text-slate-400">English</span>
                      )}
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="space-y-0.5 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Phone className="w-3.5 h-3.5 text-[#8069BF]" />
                        <span>{g.phone}</span>
                      </div>
                      {g.email && (
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                          <Mail className="w-3 h-3 text-slate-400" />
                          <span className="truncate max-w-[140px]">{g.email}</span>
                        </div>
                      )}
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold text-amber-600 flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{g.rating} / 5.0</span>
                      </div>
                      {g.dailyRateUSD ? (
                        <div className="text-[11px] font-semibold text-slate-700">
                          ${g.dailyRateUSD}/day
                        </div>
                      ) : null}
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge
                      className={`text-[10px] font-bold ${
                        g.isActive
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {g.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          type="button"
                          className="inline-flex items-center justify-center h-8 w-8 p-0 rounded-lg hover:bg-slate-100 text-slate-500 transition cursor-pointer"
                        >
                          <MoreVertical className="w-4 h-4 text-slate-500" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40 text-xs">
                        <DropdownMenuItem
                          onClick={() => {
                            setViewingGuide(g);
                            setIsDetailsOpen(true);
                          }}
                          className="gap-2 font-medium"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#8069BF]" />
                          <span>View Dossier</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setEditingGuide(g);
                            setIsFormOpen(true);
                          }}
                          className="gap-2 font-medium"
                        >
                          <Edit2 className="w-3.5 h-3.5 text-[#8069BF]" />
                          <span>Edit Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => toggleStatusMutation.mutate({ id: g.id, isActive: !g.isActive })}
                          className="gap-2 font-medium"
                        >
                          <Power className="w-3.5 h-3.5 text-amber-600" />
                          <span>{g.isActive ? 'Deactivate' : 'Activate'}</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => {
                            setGuideToDelete(g);
                            setIsDeleteOpen(true);
                          }}
                          className="gap-2 text-rose-600 font-medium"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Guide</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Modals & Drawers */}
      <GuideFormDrawer
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingGuide(null);
        }}
        initialData={editingGuide}
      />

      <GuideDetailsDrawer
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setViewingGuide(null);
        }}
        guide={viewingGuide}
      />

      <GuideDeleteModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setGuideToDelete(null);
        }}
        guide={guideToDelete}
      />
    </div>
  );
};
