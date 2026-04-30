import { Text, clx } from "@medusajs/ui"
import { VariantPrice } from "types/global"

export default async function PreviewPrice({ price }: { price: VariantPrice }) {
  if (!price) {
    return null
  }

  return (
    <>
      <Text
        className={clx("text-gray-50", {
          "text-ui-contrast-fg-primary": price.price_type === "sale",
        })}
        data-testid="price"
      >
        {price.calculated_price}
      </Text>
      {price.price_type === "sale" && (
        <Text
          className="line-through text-ui-fg-muted text-[10px]"
          data-testid="original-price"
        >
          {price.original_price}
        </Text>
      )}

    </>
  )
}
