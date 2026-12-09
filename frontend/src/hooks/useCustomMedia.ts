// Энэ файл Custom Media удирдах custom hook агуулна.
// Нэвтэрсэн хэрэглэгчийн custom media жагсаалтыг API-аас татаж, state-д хадгална.

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth, useUser } from "@clerk/nextjs";
import type { CustomMediaItem } from "@/types";
import { getCustomMedia, createCustomMedia, deleteCustomMedia } from "@/services/libraryApi";

interface UseCustomMediaReturn {
  customMediaItems: CustomMediaItem[];
  isLoading: boolean;
  error: Error | null;
  loadCustomMedia: () => Promise<void>;
  addCustomMedia: (data: Omit<CustomMediaItem, "id" | "createdAt" | "updatedAt">) => Promise<CustomMediaItem | null>;
  removeCustomMedia: (mediaId: string) => Promise<void>;
}

/**
 * useCustomMedia - Custom Media удирдах хуук
 *
 * Энэ хуук:
 * - Нэвтэрсэн хэрэглэгчийн custom media жагсаалтыг удирдаг
 * - API-аас татаж, state-д хадгална
 * - CRUD үйлдлүүдийг дэмждэг
 */
export function useCustomMedia(): UseCustomMediaReturn {
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();
  const [customMediaItems, setCustomMediaItems] = useState<CustomMediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const getTokenRef = useRef(getToken);
  getTokenRef.current = getToken;

  // Load custom media when user signs in
  const loadCustomMedia = useCallback(async () => {
    if (!user?.id) {
      setCustomMediaItems([]);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const data = await getCustomMedia(() => getTokenRef.current());
      setCustomMediaItems(data || []);
    } catch (err) {
      console.error("Failed to load custom media:", err);
      setError(err instanceof Error ? err : new Error("Failed to load custom media"));
    } finally {
      setIsLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    if (isLoaded && user?.id) {
      loadCustomMedia();
    } else if (!user?.id) {
      setCustomMediaItems([]);
    }
  }, [isLoaded, user?.id, loadCustomMedia]);

  const addCustomMedia = useCallback(
    async (data: Omit<CustomMediaItem, "id" | "createdAt" | "updatedAt">) => {
      if (!user?.id) return null;

      try {
        const newItem = await createCustomMedia(() => getTokenRef.current(), data);
        setCustomMediaItems((prev) => [newItem, ...prev]);
        return newItem;
      } catch (err) {
        console.error("Failed to create custom media:", err);
        setError(err instanceof Error ? err : new Error("Failed to create custom media"));
        return null;
      }
    },
    [user?.id]
  );

  const removeCustomMedia = useCallback(
    async (mediaId: string) => {
      if (!user?.id) return;

      try {
        await deleteCustomMedia(() => getTokenRef.current(), mediaId);
        setCustomMediaItems((prev) => prev.filter((item) => item.id !== mediaId));
      } catch (err) {
        console.error("Failed to delete custom media:", err);
        setError(err instanceof Error ? err : new Error("Failed to delete custom media"));
      }
    },
    [user?.id]
  );

  return {
    customMediaItems,
    isLoading,
    error,
    loadCustomMedia,
    addCustomMedia,
    removeCustomMedia,
  };
}