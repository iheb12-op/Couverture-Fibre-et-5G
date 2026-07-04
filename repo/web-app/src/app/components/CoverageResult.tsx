import { Wifi, Signal, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

interface CoverageResultProps {
  type: 'fiber' | '5g';
  available: boolean;
  quality?: 'excellent' | 'good' | 'moderate' | 'unavailable';
  speed?: string;
  provider?: string;
}

export default function CoverageResult({ type, available, quality, speed, provider }: CoverageResultProps) {
  const Icon = type === 'fiber' ? Wifi : Signal;

  const getQualityColor = () => {
    switch (quality) {
      case 'excellent':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'good':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'moderate':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getQualityText = () => {
    switch (quality) {
      case 'excellent':
        return 'Excellente';
      case 'good':
        return 'Bonne';
      case 'moderate':
        return 'Moyenne';
      default:
        return 'Non disponible';
    }
  };

  return (
    <div className={`border rounded-lg p-4 ${getQualityColor()}`}>
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-white/50">
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold">
              {type === 'fiber' ? 'Fibre Optique' : 'Réseau 5G'}
            </h3>
            {available ? (
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600" />
            )}
          </div>

          {available ? (
            <>
              <p className="text-sm mb-2">
                Qualité : <span className="font-medium">{getQualityText()}</span>
              </p>
              {speed && (
                <p className="text-sm mb-1">
                  Débit : <span className="font-medium">{speed}</span>
                </p>
              )}
              {provider && (
                <p className="text-sm">
                  Fournisseur : <span className="font-medium">{provider}</span>
                </p>
              )}
            </>
          ) : (
            <p className="text-sm">Non disponible à cette adresse</p>
          )}
        </div>
      </div>
    </div>
  );
}
