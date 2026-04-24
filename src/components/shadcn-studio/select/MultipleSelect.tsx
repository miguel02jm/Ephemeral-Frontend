import { Label } from "@/components/ui/label";
import type { Option } from "@/components/ui/multi-select";
import MultipleSelector from "@/components/ui/multi-select";
import { useTranslation } from "react-i18next";

const categories: Option[] = [
  {
    value: 'clothing',
    label: 'Clothing'
  },
  {
    value: 'footwear',
    label: 'Footwear'
  },
  {
    value: 'accessories',
    label: 'Accessories'
  },
  {
    value: 'jewelry',
    label: 'Jewelry',
    disable: true
  },
  {
    value: 'outerwear',
    label: 'Outerwear'
  },
  {
    value: 'fragrance',
    label: 'Fragrance'
  },
  {
    value: 'makeup',
    label: 'Makeup'
  },
  {
    value: 'skincare',
    label: 'Skincare'
  },
  {
    value: 'furniture',
    label: 'Furniture'
  },
  {
    value: 'lighting',
    label: 'Lighting'
  },
  {
    value: 'kitchenware',
    label: 'Kitchenware',
    disable: true
  },
  {
    value: 'computers',
    label: 'Computers'
  },
  {
    value: 'audio',
    label: 'Audio'
  },
  {
    value: 'wearables',
    label: 'Wearables'
  },
  {
    value: 'supplements',
    label: 'Supplements'
  },
  {
    value: 'sportswear',
    label: 'Sportswear'
  }
] as const;

const MultipleSelect = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-xs space-y-2">
      <Label>{t("common.multiselect_example_label", "Categories")}</Label>
      <MultipleSelector
        commandProps={{
          label: t("common.multiselect_command_label", "Select categories"),
        }}
        defaultOptions={categories}
        placeholder={t("common.multiselect_placeholder", "Select categories")}
        emptyIndicator={
          <p className="text-center text-sm">
            {t("common.multiselect_empty", "No results found")}
          </p>
        }
        className="w-full"
      />
      <p className="text-xs text-text-secondary" role="region" aria-live="polite">
        {t("common.inspired_by", "Inspired by")} {" "}
        <a
          href="https://shadcnui-expansions.typeart.cc/docs/multiple-selector"
          className="underline hover:text-brand-orange"
          target="_blank"
          rel="noreferrer"
        >
          {t("common.shadcn_expressions", "shadcn/ui expansions")}
        </a>
      </p>
    </div>
  );
};

export default MultipleSelect;
