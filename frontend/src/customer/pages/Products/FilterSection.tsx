import {
    Button,
    Divider,
    FormControl,
    FormControlLabel,
    FormLabel,
    Radio,
    RadioGroup,
} from "@mui/material";
import React, { useState } from "react";
import { teal } from "@mui/material/colors";
import { colors } from "../../../data/Filter/color";
import { price } from "../../../data/Filter/price";
import { discount } from "../../../data/Filter/discount";
import { useSearchParams } from "react-router-dom";

const labelSx = {
    fontSize: "16px",
    fontWeight: "bold",
    pb: "14px",
    color: teal[600],
};

const FilterSection = () => {
    const [expendColor, setExpendColor] = useState(false);
    const [searchParams, setSearchParams] = useSearchParams();

    const handleExpendColor = () => {
        setExpendColor(!expendColor);
    };

    const updateFilterParams = (e: any) => {
        const { value, name } = e.target;
        const params = new URLSearchParams(searchParams);
        if (value) {
            params.set(name, value);
        } else {
            params.delete(name);
        }
        setSearchParams(params);
    };

    const clearAllFilters = () => {
        setSearchParams(new URLSearchParams());
    };

    return (
        <div className="-z-50 space-y-5 bg-white">
            <div className="flex items-center justify-between h-[40px] px-9 lg:border-r">
                <p className="text-lg font-semibold">Filters</p>
                <Button
                    onClick={clearAllFilters}
                    size="small"
                    className="text-teal-600 cursor-pointer font-semibold"
                >
                    clear all
                </Button>
            </div>
            <Divider />

            <div className="px-9 space-y-6">
                {/* COLOR */}
                <section>
                    <FormControl sx={{ zIndex: 0 }}>
                        <FormLabel sx={labelSx} className="text-2xl font-semibold" id="color">
                            Color
                        </FormLabel>
                        <RadioGroup
                            onChange={updateFilterParams}
                            aria-labelledby="color"
                            value={searchParams.get("color") || ""}
                            name="color"
                        >
                            {colors
                                .slice(0, expendColor ? colors.length : 5)
                                .map((item) => (
                                    <FormControlLabel
                                        sx={{ fontSize: "12px" }}
                                        key={item.name}
                                        value={item.name}
                                        control={<Radio size="small" />}
                                        label={
                                            <div className="flex items-center gap-3">
                                                <p>{item.name}</p>
                                                <span
                                                    style={{ backgroundColor: item.hex }}
                                                    className="h-5 w-5 rounded-full border"
                                                ></span>
                                            </div>
                                        }
                                    />
                                ))}
                        </RadioGroup>
                    </FormControl>
                    <div>
                        <button
                            onClick={handleExpendColor}
                            className="text-teal-600 cursor-pointer hover:text-teal-900 flex items-center"
                        >
                            {expendColor ? "hide" : `+ ${colors.length - 5} more`}
                        </button>
                    </div>
                </section>
                <Divider />

                {/* PRICE */}
                <section>
                    <FormControl>
                        <FormLabel sx={labelSx} className="text-2xl font-semibold" id="price">
                            Price
                        </FormLabel>
                        <RadioGroup
                            name="price"
                            onChange={updateFilterParams}
                            aria-labelledby="price"
                            value={searchParams.get("price") || ""}
                        >
                            {price.map((item) => (
                                <FormControlLabel
                                    key={item.name}
                                    value={item.value}
                                    control={<Radio size="small" />}
                                    label={item.name}
                                />
                            ))}
                        </RadioGroup>
                    </FormControl>
                </section>
                <Divider />

                {/* DISCOUNT */}
                <section>
                    <FormControl>
                        <FormLabel sx={labelSx} className="text-2xl font-semibold" id="discount">
                            Discount
                        </FormLabel>
                        <RadioGroup
                            name="discount"
                            onChange={updateFilterParams}
                            aria-labelledby="discount"
                            value={searchParams.get("discount") || ""}
                        >
                            {discount.map((item) => (
                                <FormControlLabel
                                    key={item.name}
                                    value={item.value}
                                    control={<Radio size="small" />}
                                    label={item.name}
                                />
                            ))}
                        </RadioGroup>
                    </FormControl>
                </section>
            </div>
        </div>
    );
};

export default FilterSection;