"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { propertySchema } from "@/types/propertySchema";
import { predictPrice } from "@/services/mlApi";

import usePredictionHistory from "@/hooks/usePredictionHistory";
import PredictionChart
  from "@/components/PredictionChart";

import ComparisonTable
  from "@/components/ComparisonTable";

export default function EstimatorPage() {
  const [prediction, setPrediction] =
    useState<number | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [apiError, setApiError] =
    useState<string | null>(null);

  const {
    history,
    addPrediction,
  } = usePredictionHistory();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(propertySchema),
  });

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      setApiError(null);

      const result = await predictPrice(data);

      setPrediction(result.predicted_price);

      addPrediction({
        id: Date.now(),
        price: result.predicted_price,
        ...data,
      });
    } catch (error: any) {
      console.error(error);

      setApiError(
        error?.response?.data?.detail?.[0]?.msg ||
        "Prediction failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-2">
        Property Value Estimator
      </h1>

      <p className="text-gray-600 mb-6">
        Enter values within the training dataset range
        for accurate predictions.
      </p>

      {apiError && (
        <div className="bg-red-100 border border-red-300 text-red-700 p-3 rounded mb-4">
          {apiError}
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >

        {/* Square Footage */}
        <div>
          <label className="block mb-1 font-medium">
            Square Footage (980 - 2400)
          </label>

          <input
            type="number"
            min={980}
            max={2400}
            placeholder="e.g. 1550"
            className="border p-2 w-full rounded"
            {...register("square_footage", {
              valueAsNumber: true,
            })}
          />

          {errors.square_footage && (
            <p className="text-red-500 text-sm">
              {String(errors.square_footage.message)}
            </p>
          )}
        </div>

        {/* Bedrooms */}
        <div>
          <label className="block mb-1 font-medium">
            Bedrooms (2 - 4)
          </label>

          <input
            type="number"
            min={2}
            max={4}
            placeholder="e.g. 3"
            className="border p-2 w-full rounded"
            {...register("bedrooms", {
              valueAsNumber: true,
            })}
          />

          {errors.bedrooms && (
            <p className="text-red-500 text-sm">
              {String(errors.bedrooms.message)}
            </p>
          )}
        </div>

        {/* Bathrooms */}
        <div>
          <label className="block mb-1 font-medium">
            Bathrooms (1 - 3)
          </label>

          <input
            type="number"
            step="0.5"
            min={1}
            max={3}
            placeholder="e.g. 2"
            className="border p-2 w-full rounded"
            {...register("bathrooms", {
              valueAsNumber: true,
            })}
          />

          {errors.bathrooms && (
            <p className="text-red-500 text-sm">
              {String(errors.bathrooms.message)}
            </p>
          )}
        </div>

        {/* Year Built */}
        <div>
          <label className="block mb-1 font-medium">
            Year Built (1978 - 2012)
          </label>

          <input
            type="number"
            min={1978}
            max={2012}
            placeholder="e.g. 1997"
            className="border p-2 w-full rounded"
            {...register("year_built", {
              valueAsNumber: true,
            })}
          />

          {errors.year_built && (
            <p className="text-red-500 text-sm">
              {String(errors.year_built.message)}
            </p>
          )}
        </div>

        {/* Lot Size */}
        <div>
          <label className="block mb-1 font-medium">
            Lot Size (4400 - 10500)
          </label>

          <input
            type="number"
            min={4400}
            max={10500}
            placeholder="e.g. 6800"
            className="border p-2 w-full rounded"
            {...register("lot_size", {
              valueAsNumber: true,
            })}
          />

          {errors.lot_size && (
            <p className="text-red-500 text-sm">
              {String(errors.lot_size.message)}
            </p>
          )}
        </div>

        {/* Distance */}
        <div>
          <label className="block mb-1 font-medium">
            Distance To City Center (2.1 - 8.2)
          </label>

          <input
            type="number"
            step="0.1"
            min={2.1}
            max={8.2}
            placeholder="e.g. 4.1"
            className="border p-2 w-full rounded"
            {...register("distance_to_city_center", {
              valueAsNumber: true,
            })}
          />

          {errors.distance_to_city_center && (
            <p className="text-red-500 text-sm">
              {String(errors.distance_to_city_center.message)}
            </p>
          )}
        </div>

        {/* School Rating */}
        <div>
          <label className="block mb-1 font-medium">
            School Rating (6.5 - 9.1)
          </label>

          <input
            type="number"
            step="0.1"
            min={6.5}
            max={9.1}
            placeholder="e.g. 7.6"
            className="border p-2 w-full rounded"
            {...register("school_rating", {
              valueAsNumber: true,
            })}
          />

          {errors.school_rating && (
            <p className="text-red-500 text-sm">
              {String(errors.school_rating.message)}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white p-3 rounded md:col-span-2 disabled:opacity-50"
        >
          {loading
            ? "Predicting..."
            : "Predict Price"}
        </button>

      </form>

      {prediction !== null && (
        <div className="mt-8 p-5 border rounded bg-green-50">
          <h2 className="text-xl font-semibold">
            Predicted Price
          </h2>

          <p className="text-3xl font-bold text-green-700">
            ${prediction.toLocaleString()}
          </p>
        </div>
      )}

      

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Prediction History
        </h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Predicted Price</th>
            </tr>
          </thead>

          <tbody>
            {history.map((item: any) => (
              <tr key={item.id}>
                <td className="border p-2">
                  {item.id}
                </td>

                <td className="border p-2">
                  ${item.price.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <PredictionChart history={history} />
        <ComparisonTable history={history} />
      </div>

    </div>
  );
}