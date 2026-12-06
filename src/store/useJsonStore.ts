import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { persistenceService } from '../services/persistence';
import { SettingsType } from 'json-custom-view';

type State = {
  mainJson: string | null;
  settings: SettingsType;
};

type Actions = {
  loadMainJson: () => Promise<void>;
  saveMainJson: (data: string | null) => Promise<boolean>;

  loadSettings: () => Promise<void>;
  saveSettings: (settings: SettingsType) => Promise<boolean>;
  updateSettings: (settings: Partial<SettingsType>) => Promise<boolean>;
};

type JsonStore = State & Actions;

const defaultSettings: SettingsType = {};

export const useJsonStore = create<JsonStore>()(
  devtools(
    (set, get) => ({
      mainJson: null,
      settings: defaultSettings,

      loadMainJson: async () => {
        const mainJson = await persistenceService.loadMainJson();
        set({ mainJson }, undefined, 'loadMainJson');
      },

      saveMainJson: async (data) => {
        try {
          await Promise.all([
            persistenceService.saveMainJson(data),
            persistenceService.saveSettings(defaultSettings),
          ]);
          set(
            { mainJson: data, settings: defaultSettings },
            undefined,
            'saveMainJson'
          );
          return true;

        } catch (error) {
          console.error('Failed to save JSON:', error);
          return false;
        }
      },

      loadSettings: async () => {
        const settings = await persistenceService.loadSettings();
        set({ settings }, undefined, 'loadSettings');
      },

      saveSettings: async (settings) => {
        set({ settings }, undefined, 'saveSettings');

        try {
          await persistenceService.saveSettings(settings);
          return true;

        } catch (error) {
          console.error('Failed to save Settings:', error);
          return false;
        }
      },

      updateSettings: async (settingsToUpdate) => {
        set(
          (state) => ({ settings: { ...state.settings, ...settingsToUpdate } }),
          undefined,
          'updateSettings'
        );

        try {
          await persistenceService.saveSettings(get().settings);
          return true;

        } catch (error) {
          console.error('Failed to update Settings:', error);
          return false;
        }
      },
    }
    ), { name: 'JsonStore', enabled: import.meta.env.DEV }
  )
);
