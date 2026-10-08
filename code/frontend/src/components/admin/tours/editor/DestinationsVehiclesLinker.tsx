import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { TourPackage, VehicleCompatibilityType } from '@/types/tour';
import { useDestinationsQuery } from '@/hooks/queries/useDestinationsQuery';
import { usePublicVehicleTypesQuery } from '@/hooks/queries/useVehicleTypesQuery';
import { ADMIN_ROUTES } from '@/routes/routePaths';
import { AdminButton } from '@/components/admin/common/AdminButton';
import { Input } from '@/components/ui/Input';
import { MapPin, Car, Plus, Check, Navigation, Loader2, ExternalLink, Users, Luggage } from 'lucide-react';

import { FormMessage } from '@/components/ui/FormMessage';

interface DestinationsVehiclesLinkerProps {
  formData: TourPackage;
  onChange: (updated: Partial<TourPackage>) => void;
  errors?: Record<string, string>;
}

export const DestinationsVehiclesLinker: React.FC<DestinationsVehiclesLinkerProps> = ({
  formData,
  onChange,
  errors,
}) => {
  const [customDestInput, setCustomDestInput] = useState('');
  const { data: destinationsData, isLoading: isLoadingDestinations } = useDestinationsQuery({
    limit: 100,
  });
  const { data: dbVehicleTypes = [], isLoading: isLoadingVehicles } = usePublicVehicleTypesQuery();

  const dbDestinations = destinationsData?.data || [];
  const selectedDestinations = formData.destinations || [];
  const selectedDestinationIds = formData.destinationIds || [];
  const selectedVehicles = formData.supportedVehicles || ['Sedan', 'SUV', 'Van'];

  const handleToggleDbDestination = (destId: number, destName: string) => {
    const isIdSelected = selectedDestinationIds.includes(destId);
    const isNameSelected = selectedDestinations.includes(destName);

    const updatedIds = isIdSelected
      ? selectedDestinationIds.filter((id) => id !== destId)
      : [...selectedDestinationIds, destId];

    const updatedNames = isNameSelected
      ? selectedDestinations.filter((d) => d !== destName)
      : [...selectedDestinations, destName];

    onChange({
      destinationIds: updatedIds,
      destinations: updatedNames,
      destinationId: updatedIds.length > 0 ? updatedIds[0] : null,
    });
  };

  const handleAddCustomDestination = () => {
    if (!customDestInput.trim()) return;
    const dest = customDestInput.trim();
    if (!selectedDestinations.includes(dest)) {
      // Check if it matches any DB destination by name
      const matchingDbDest = dbDestinations.find(
        (d) => d.name.toLowerCase() === dest.toLowerCase(),
      );
      if (matchingDbDest) {
        handleToggleDbDestination(matchingDbDest.id, matchingDbDest.name);
      } else {
        onChange({
          destinations: [...selectedDestinations, dest],
        });
      }
    }
    setCustomDestInput('');
  };

  const handleRemoveDestination = (destName: string) => {
    const matchingDbDest = dbDestinations.find(
      (d) => d.name.toLowerCase() === destName.toLowerCase(),
    );
    const updatedIds = matchingDbDest
      ? selectedDestinationIds.filter((id) => id !== matchingDbDest.id)
      : selectedDestinationIds;

    onChange({
      destinations: selectedDestinations.filter((d) => d !== destName),
      destinationIds: updatedIds,
      destinationId: updatedIds.length > 0 ? updatedIds[0] : null,
    });
  };

  const handleToggleVehicle = (vehicleName: string) => {
    const isSelected = selectedVehicles.some(
      (v) => v.toLowerCase() === vehicleName.toLowerCase(),
    );
    let updated: VehicleCompatibilityType[];
    if (isSelected) {
      if (selectedVehicles.length === 1) return; // Must have at least 1 vehicle option
      updated = selectedVehicles.filter(
        (v) => v.toLowerCase() !== vehicleName.toLowerCase(),
      );
    } else {
      updated = [...selectedVehicles, vehicleName as VehicleCompatibilityType];
    }
    onChange({ supportedVehicles: updated });
  };

  return (
    <div className="space-y-6">
      {/* Destinations Covered Setup */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
                Destinations Covered in Tour ({selectedDestinations.length} Selected)
              </h3>
              <p className="text-xs text-slate-500">
                Select from verified database destinations or add stops to link to this Sri Lanka itinerary.
              </p>
            </div>
          </div>
          <Link
            to={ADMIN_ROUTES.DESTINATIONS}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#8069BF] hover:underline"
          >
            <span>Manage Destinations</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {(errors?.destinationIds || errors?.destinationId) && (
          <FormMessage
            error={errors.destinationIds || errors.destinationId}
            className="text-xs font-semibold p-3 bg-rose-50/50 rounded-xl border border-rose-200"
          />
        )}

        {/* Circuit Route Visualizer */}
        {selectedDestinations.length > 0 && (
          <div className="p-4 bg-gradient-to-r from-slate-900 to-[#1F1B26] text-white rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-1.5 text-[#C9A74D] text-[10px] font-bold uppercase tracking-wider">
              <Navigation className="w-3.5 h-3.5" />
              <span>Tour Travel Circuit Sequence</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              {selectedDestinations.map((dest, idx) => (
                <React.Fragment key={dest}>
                  <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 text-slate-100">
                    {dest}
                  </span>
                  {idx < selectedDestinations.length - 1 && (
                    <span className="text-[#C9A74D] font-black">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Selected Destination Chips */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-2">
            Active Selected Destinations
          </label>
          <div className="flex flex-wrap gap-2 min-h-[42px] p-3 bg-slate-50 rounded-2xl border border-slate-200">
            {selectedDestinations.length > 0 ? (
              selectedDestinations.map((dest) => (
                <span
                  key={dest}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-[#8069BF] text-white font-bold shadow-2xs"
                >
                  <MapPin className="w-3 h-3 text-[#C9A74D]" />
                  <span>{dest}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveDestination(dest)}
                    className="w-4 h-4 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white text-[10px] ml-1"
                  >
                    ✕
                  </button>
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">
                No destinations selected yet. Choose from the database list below.
              </span>
            )}
          </div>
        </div>

        {/* Add custom destination input */}
        <div className="flex gap-2">
          <Input
            value={customDestInput}
            onChange={(e) => setCustomDestInput(e.target.value)}
            placeholder="Add a stop or custom landmark (e.g., Sinharaja Forest, Ella Nine Arch)..."
            className="text-xs rounded-xl"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddCustomDestination();
              }
            }}
          />
          <AdminButton
            variant="primary"
            size="sm"
            icon={<Plus className="w-3.5 h-3.5" />}
            onClick={handleAddCustomDestination}
            className="shrink-0"
          >
            Add Stop
          </AdminButton>
        </div>

        {/* Live Database Destinations Picker */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Database Destinations ({dbDestinations.length} available)
            </label>
            {isLoadingDestinations && (
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#8069BF]" />
                <span>Loading destinations...</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {dbDestinations.map((dest) => {
              const isSelected =
                selectedDestinationIds.includes(dest.id) ||
                selectedDestinations.includes(dest.name);
              return (
                <button
                  type="button"
                  key={dest.id}
                  onClick={() => handleToggleDbDestination(dest.id, dest.name)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#8069BF] text-white border-[#8069BF] shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#8069BF]/40 hover:bg-slate-50'
                  }`}
                >
                  {isSelected ? (
                    <Check className="w-3.5 h-3.5 text-white" />
                  ) : (
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  <span>{dest.name}</span>
                  {dest.region && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded font-normal ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {dest.region}
                    </span>
                  )}
                </button>
              );
            })}
            {!isLoadingDestinations && dbDestinations.length === 0 && (
              <p className="text-xs text-slate-400 italic">
                No destinations found in the database. Use the input above or create destinations in the admin panel.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Vehicle Options Setup */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Car className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#1F1B26] font-outfit">
                Connected Vehicle Fleet Options ({selectedVehicles.length} Supported)
              </h3>
              <p className="text-xs text-slate-500">
                Select active fleet vehicle categories from the database that travelers can choose for this tour.
              </p>
            </div>
          </div>
          <Link
            to={ADMIN_ROUTES.FLEET}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#8069BF] hover:underline"
          >
            <span>Manage Fleet</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoadingVehicles ? (
          <div className="flex items-center justify-center p-8 text-slate-400 gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-[#8069BF]" />
            <span className="text-xs font-semibold">Loading fleet vehicle types...</span>
          </div>
        ) : dbVehicleTypes.length === 0 ? (
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2">
            <p className="text-xs text-slate-500 font-medium">
              No vehicle types found in the database.
            </p>
            <Link
              to={ADMIN_ROUTES.FLEET}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#8069BF] hover:underline"
            >
              <span>Add Vehicle Categories in Fleet Management</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dbVehicleTypes.map((veh) => {
              const isSelected = selectedVehicles.some(
                (v) => v.toLowerCase() === veh.name.toLowerCase(),
              );

              return (
                <div
                  key={veh.id}
                  onClick={() => handleToggleVehicle(veh.name)}
                  className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? 'border-[#8069BF] bg-[#8069BF]/5 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? 'bg-[#8069BF] text-white border-[#8069BF]/30 shadow-xs'
                            : 'bg-slate-100 text-slate-500 border-slate-200'
                        }`}
                      >
                        {veh.imageUrl ? (
                          <img
                            src={veh.imageUrl}
                            alt={veh.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Car className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-[#1F1B26] font-outfit">
                          {veh.name}
                        </div>
                        <div className="text-[11px] text-slate-500 font-semibold mt-0.5">
                          Category ID: #{veh.id}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#8069BF] text-white border-[#8069BF]'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2 border-t border-slate-100/80 text-[11px] font-semibold text-slate-500">
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#8069BF]" />
                      <span>{veh.capacity} Passengers</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Luggage className="w-3.5 h-3.5 text-amber-600" />
                      <span>{veh.luggageCap} Standard Bags</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
