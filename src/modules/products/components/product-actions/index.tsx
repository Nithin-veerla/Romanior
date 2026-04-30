"use client"

import { addToCart } from "@lib/data/cart"
import { useIntersection } from "@lib/hooks/use-in-view"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@medusajs/ui"
import Divider from "@modules/common/components/divider"
import OptionSelect from "@modules/products/components/product-actions/option-select"
import { isEqual } from "lodash"
import { useParams, usePathname, useSearchParams } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import ProductPrice from "../product-price"
import MobileActions from "./mobile-actions"
import { useRouter } from "next/navigation"
import { getRegion } from "@lib/data/regions"

type ProductActionsProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  disabled?: boolean
}

const optionsAsKeymap = (
  variantOptions: HttpTypes.StoreProductVariant["options"]
) => {
  return variantOptions?.reduce((acc: Record<string, string>, varopt: any) => {
    acc[varopt.option_id] = varopt.value
    return acc
  }, {})
}

export default function ProductActions({
  product,
  disabled,
}: ProductActionsProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [options, setOptions] = useState<Record<string, string | undefined>>({})
  const [isAdding, setIsAdding] = useState(false)
  const countryCode = useParams().countryCode as string

  // If there is only 1 variant, preselect the options
  useEffect(() => {
    if (product.variants?.length === 1) {
      const variantOptions = optionsAsKeymap(product.variants[0].options)
      setOptions(variantOptions ?? {})
    }
  }, [product.variants])

  // const selectedVariant = useMemo(() => {
  //   if (!product.variants || product.variants.length === 0) {
  //     return
  //   }

  //   return product.variants.find((v) => {
  //     const variantOptions = optionsAsKeymap(v.options)
  //     return isEqual(variantOptions, options)
  //   })
  // }, [product.variants, options])

  // update the options when a variant is selected

// 1. Helper to convert variant options to a simple map { optionId: value }
const getVariantOptionsMap = (variant: HttpTypes.StoreProductVariant) => {
  if (!variant.options) return {};
  return variant.options.reduce((acc: Record<string, string>, opt: any) => {
    // Ensure we use the option_id as the key
    acc[opt.option_id] = opt.value;
    return acc;
  }, {});
};

// 2. The Selected Variant Logic
// 2. The Selected Variant Logic (Updated)
const selectedVariant = useMemo(() => {
  if (!product.variants || product.variants.length === 0) return undefined;

  // If no options are selected yet, we can't determine a specific variant
  if (Object.keys(options).length === 0) return undefined;

  return product.variants.find((v) => {
    const vOptions = getVariantOptionsMap(v);
    
    // Check if every key in our CURRENT state exists in the variant and matches
    // We don't care about keys in the variant that aren't in our state yet (partial selection)
    const isMatch = Object.keys(options).every((key) => {
      return vOptions[key] === options[key];
    });

    return isMatch;
  });
}, [product.variants, options]);

// 3. Valid Variant Logic
const isValidVariant = useMemo(() => {
  return !!selectedVariant;
}, [selectedVariant]);
  const setOptionValue = (optionId: string, value: string) => {
    setOptions((prev) => ({
      ...prev,
      [optionId]: value,
    }))
  }

  //check if the selected options produce a valid variant
  // const isValidVariant = useMemo(() => {
  //   return product.variants?.some((v) => {
  //     const variantOptions = optionsAsKeymap(v.options)
  //     return isEqual(variantOptions, options)
  //   })
  // }, [product.variants, options])

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())
    const value = isValidVariant ? selectedVariant?.id : null

    if (params.get("v_id") === value) {
      return
    }

    if (value) {
      params.set("v_id", value)
    } else {
      params.delete("v_id")
    }

    router.replace(pathname + "?" + params.toString())
  }, [selectedVariant, isValidVariant])

  // check if the selected variant is in stock
// check if the selected variant is in stock
const inStock = useMemo(() => {
  if (!selectedVariant) return false;

  // 1. If inventory management is OFF → always in stock
  if (!selectedVariant.manage_inventory) {
    return true;
  }

  // 2. If backorders allowed → always in stock
  if (selectedVariant.allow_backorder) {
    return true;
  }

  // 3. Try to get quantity from inventory_items (Medusa V2 structure)
  // We use 'as any' because the default types don't include inventory_items yet
  const variantAny = selectedVariant as any;
  let totalQuantity = 0;
  
  if (variantAny.inventory_items && variantAny.inventory_items.length > 0) {
    variantAny.inventory_items.forEach((item: any) => {
      if (item.location_levels) {
        item.location_levels.forEach((level: any) => {
          // Sum up 'available_quantity' from all locations
          totalQuantity += level.available_quantity || 0;
        });
      }
    });
  } else {
    // Fallback to the direct field if it exists
    totalQuantity = selectedVariant.inventory_quantity ?? 0;
  }

  return totalQuantity > 0;
}, [selectedVariant]);

  const actionsRef = useRef<HTMLDivElement>(null)

  const inView = useIntersection(actionsRef, "0px")

  // add the selected variant to the cart
  const handleAddToCart = async () => {
    if (!selectedVariant?.id) return null


    setIsAdding(true)

    await addToCart({
      variantId: selectedVariant.id,
      quantity: 1,
      countryCode,
    })
    console.log("Added to cart successfully!")
    setIsAdding(false)
  }

  // Inside ProductActions component
useEffect(() => {
  const checkRegion = async () => {
    const region = await getRegion(countryCode);
    console.log("Country Code:", countryCode);
    console.log("Found Region:", region);
  };
  checkRegion();
}, [countryCode]);

  return (
    <>
      <div className="flex flex-col gap-y-2" ref={actionsRef}>
        <div>
          {(product.variants?.length ?? 0) > 1 && (
            <div className="flex flex-col gap-y-4">
              {(product.options || []).map((option) => {
                return (
                  <div key={option.id}>
                    <OptionSelect
                      option={option}
                      current={options[option.id]}
                      updateOption={setOptionValue}
                      title={option.title ?? ""}
                      data-testid="product-options"
                      disabled={!!disabled || isAdding}
                    />
                  </div>
                )
              })}
              <Divider />
            </div>
          )}
        </div>

        <ProductPrice product={product} variant={selectedVariant} />

        <Button
          onClick={handleAddToCart}
          disabled={
            !inStock ||
            !selectedVariant ||
            !!disabled ||
            isAdding ||
            !isValidVariant
          }
          variant="primary"
          className="w-full h-10"
          isLoading={isAdding}
          data-testid="add-product-button"
        >
          {!selectedVariant && !options
            ? "Select variant"
            : !inStock || !isValidVariant
            ? "Out of stock"
            : "Add to cart"}
        </Button>
        <MobileActions
          product={product}
          variant={selectedVariant}
          options={options}
          updateOptions={setOptionValue}
          inStock={inStock}
          handleAddToCart={handleAddToCart}
          isAdding={isAdding}
          show={!inView}
          optionsDisabled={!!disabled || isAdding}
        />
      </div>
    </>
  )
}
