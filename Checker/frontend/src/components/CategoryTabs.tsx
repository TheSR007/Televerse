import { Shield, Cpu, Code, Brain, LucideIcon } from 'lucide-react';
import { Transaction, TransactionSummary } from '@/lib/api';
import { Badge } from '@/components/ui/badge';

interface CategoryConfig {
  name: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
}

const categoryConfig: Record<string, CategoryConfig> = {
  IOTrix: {
    name: 'IOTrix',
    icon: Cpu,
    color: 'iotrix-500',
    bgColor: 'bg-iotrix-50 hover:bg-iotrix-100',
    textColor: 'text-iotrix-600',
    borderColor: 'border-iotrix-500'
  },
  ApiAvengers: {
    name: 'Api Avengers',
    icon: Code,
    color: 'apiavengers-500',
    bgColor: 'bg-apiavengers-50 hover:bg-apiavengers-100',
    textColor: 'text-apiavengers-600',
    borderColor: 'border-apiavengers-500'
  },
  StealthFlags: {
    name: 'Stealth Flags',
    icon: Shield,
    color: 'stealthflags-500',
    bgColor: 'bg-stealthflags-50 hover:bg-stealthflags-100',
    textColor: 'text-stealthflags-600',
    borderColor: 'border-stealthflags-500'
  },
  AIFication: {
    name: 'AI Fication',
    icon: Brain,
    color: 'aifciation-500',
    bgColor: 'bg-aifciation-50 hover:bg-aifciation-100',
    textColor: 'text-aifciation-600',
    borderColor: 'border-aifciation-500'
  }
};

interface CategoryTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  data: Record<string, Transaction[]>;
  stats: TransactionSummary | null;
}

export default function CategoryTabs({ 
  activeCategory, 
  onCategoryChange, 
  data, 
  stats 
}: CategoryTabsProps) {
  return (
    <div className="bg-card border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap gap-2 sm:gap-4 py-4" aria-label="Tabs">
          {Object.entries(categoryConfig).map(([key, config]) => {
            const Icon = config.icon;
            const count = data[key]?.length || 0;
            const isActive = activeCategory === key;
            
            return (
              <button
                key={key}
                onClick={() => onCategoryChange(key)}
                className={`
                  flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 font-medium text-sm
                  transition-all duration-200
                  ${isActive 
                    ? `${config.color} ${config.bgColor} ${config.borderColor} shadow-sm` 
                    : 'border-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }
                `}
              >
                <Icon className="h-4 w-4" />
                <span>{config.name}</span>
                {count > 0 && (
                  <Badge 
                    variant={isActive ? "default" : "secondary"}
                    className="ml-1"
                  >
                    {count}
                  </Badge>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
