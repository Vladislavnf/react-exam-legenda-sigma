import React, { useState } from "react";
import {
  Card,
  Typography,
  InputNumber,
  ColorPicker,
  Button,
  Flex,
  message,
} from "antd";
import { text } from "./utils/language";

interface CardSettings {
  backgroundColor: string;
  padding: number;
  titleSize: number;
  descriptionSize: number;
  titleColor: string;
  textColor: string;
  tagColor: string;
  backgroundImage?: string;
  backgroundOpacity?: number;
  backgroundSize?: string;
  backgroundPosition?: string;
  fontFamily?: string;
}

interface Props {
  onUpdate: (settings: CardSettings) => void;
  language: keyof typeof text;
}

const Settings: React.FC<Props> = ({
  onUpdate,
  language,
}) => {
  const t = text[language];

  const [settings, setSettings] = useState<CardSettings>(() => {
    const saved = localStorage.getItem("cardSettings");

    return saved
      ? JSON.parse(saved)
      : {
          backgroundColor: "#ffffff",
          padding: 30,
          titleSize: 10,
          descriptionSize: 10,
          titleColor: "#000000",
          textColor: "#000000",
          tagColor: "#1677ff",
          backgroundImage: "",
          backgroundOpacity: 1,
          backgroundSize: "cover",
          backgroundPosition: "center",
          fontFamily: "Arial",
        };
  });

  const saveSettings = () => {
    localStorage.setItem(
      "cardSettings",
      JSON.stringify(settings)
    );

    onUpdate(settings);

    message.success(t.settingsSaved);
  };

  return (
    <Card
      style={{
        maxWidth: 500,
        boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
      }}
    >
      <Typography.Title
        level={3}
        style={{
          color: "#2e7d32",
          marginTop: 0,
        }}
      >
        {t.settingsTitle}
      </Typography.Title>

      <Flex vertical gap={16}>
        <div>
          <Typography.Text>
            {t.backgroundColorSetting}
          </Typography.Text>

          <div style={{ marginTop: 6 }}>
            <ColorPicker
              value={settings.backgroundColor}
              onChange={(color) =>
                setSettings({
                  ...settings,
                  backgroundColor: color.toHexString(),
                })
              }
            />
          </div>
        </div>

        <div>
          <Typography.Text>
            {t.paddingSetting}
          </Typography.Text>

          <div style={{ marginTop: 6 }}>
            <InputNumber
              min={20}
              value={settings.padding}
              addonAfter="px"
              onChange={(value) => {
                const padding = Math.max(20, Number(value));
                const maxText = padding - 5;

                setSettings({
                  ...settings,
                  padding,
                  titleSize: Math.min(
                    settings.titleSize,
                    maxText
                  ),
                  descriptionSize: Math.min(
                    settings.descriptionSize,
                    maxText
                  ),
                });
              }}
            />
          </div>
        </div>

        <div>
          <Typography.Text>
            {t.titleSizeSetting}
          </Typography.Text>

          <div style={{ marginTop: 6 }}>
            <InputNumber
              value={settings.titleSize}
              addonAfter="px"
              onChange={(value) => {
                const max = Math.max(
                  0,
                  settings.padding - 5
                );

                setSettings({
                  ...settings,
                  titleSize: Math.min(
                    Number(value),
                    max
                  ),
                });
              }}
            />
          </div>
        </div>

        <div>
          <Typography.Text>
            {t.descriptionSizeSetting}
          </Typography.Text>

          <div style={{ marginTop: 6 }}>
            <InputNumber
              value={settings.descriptionSize}
              addonAfter="px"
              onChange={(value) => {
                const max = Math.max(
                  0,
                  settings.padding - 5
                );

                setSettings({
                  ...settings,
                  descriptionSize: Math.min(
                    Number(value),
                    max
                  ),
                });
              }}
            />
          </div>
        </div>

        <Button
          type="primary"
          onClick={saveSettings}
          style={{
            width: "fit-content",
          }}
        >
          {t.save}
        </Button>

        <Typography.Title
          level={4}
          style={{
            marginBottom: 0,
          }}
        >
          {t.preview}
        </Typography.Title>

        <Card
          style={{
            display: "inline-block",
            minWidth: 220,
            maxWidth: 420,
            width: "fit-content",
            backgroundColor: settings.backgroundColor,
            transition: "all .3s ease",
            boxShadow: "0 4px 8px rgba(0,0,0,.2)",
          }}
          styles={{
            body: {
              padding: settings.padding,
            },
          }}
        >
          <Typography.Title
            level={5}
            style={{
              fontSize: settings.titleSize,
              marginTop: 0,
              lineHeight: 1.2,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {t.previewTitle}
          </Typography.Title>

          <Typography.Paragraph
            style={{
              fontSize: settings.descriptionSize,
              marginBottom: 0,
              lineHeight: 1.4,
              overflowWrap: "break-word",
              wordBreak: "normal",
            }}
          >
            {t.previewDescription}
          </Typography.Paragraph>
        </Card>
      </Flex>
    </Card>
  );
};

export default Settings;