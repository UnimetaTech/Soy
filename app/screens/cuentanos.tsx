/**
 * @file Cuentanos.tsx
 * @description Pantalla para enviar y mostrar experiencias personales.
 */

import { useState } from "react";
import { StyleSheet, ScrollView, Alert, View } from "react-native";
import { Image } from 'expo-image';
import { Layout, Input, Button, Card } from '@ui-kitten/components';
import { ScreenContainer } from "@/components/ui/ScreenBack";
import Text from "@/components/ui/Text";

const bannerImage = require("@/assets/images/Banner.webp");

type Experience = { name: string; email: string; message: string; date: string };

export default function Cuentanos() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [bannerLoaded, setBannerLoaded] = useState(false);

  const handleChange = (field: keyof typeof form) => (value: string) =>
    setForm({ ...form, [field]: value });

  const handleSubmit = () => {
    const { name, email, message } = form;
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert("¡Oops!", "Por favor llena todos los campos.");
      return;
    }

    const newExp: Experience = { ...form, date: new Date().toLocaleString() };
    setExperiences([newExp, ...experiences]);
    setForm({ name: "", email: "", message: "" });
    Alert.alert("¡Gracias!", "Tu experiencia ha sido registrada.");
  };

  return (
    <Layout style={styles.container}>
      <ScreenContainer>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
        // maxToRenderPerBatch={10}
        // windowSize={10}
        >
          <Image
            source={bannerImage}
            style={styles.banner}
            contentFit="cover"
            transition={300}
            onLoad={() => setBannerLoaded(true)}
            placeholder={!bannerLoaded ? bannerImage : null}
            cachePolicy="memory-disk"
            priority="high"
          />

          <View style={styles.form}>
            <Text category="h5" style={styles.title}>¡Cuéntanos tu experiencia!</Text>

            <ExperienceInput label="Tu nombre" placeholder="Escribe tu nombre" value={form.name} onChange={handleChange("name")} />
            <ExperienceInput label="Tu correo" placeholder="ejemplo@correo.com" value={form.email} onChange={handleChange("email")} keyboardType="email-address" autoCapitalize="none" />
            <ExperienceInput label="Tu historia" placeholder="¿Qué te gustó? ¿Qué aprendiste?" value={form.message} onChange={handleChange("message")} multiline />

            <Button onPress={handleSubmit} style={styles.button}>
              {() => <Text style={styles.buttonText}>Enviar experiencia</Text>}
            </Button>

            <Text category="s1" style={styles.subtitle}>
              {experiences.length > 0
                ? `Historias compartidas: ${experiences.length}`
                : "Aún no hay historias registradas"}
            </Text>

            {experiences.map((exp, idx) => (
              <Card key={idx} style={styles.card}>
                <Text style={styles.cardName}>{exp.name}</Text>
                <Text appearance="hint" category="c1">{exp.date}</Text>
                <Text style={styles.cardMessage}>🗨️ {exp.message}</Text>
              </Card>
            ))}
          </View>
        </ScrollView>
      </ScreenContainer>
    </Layout>
  );
}

function ExperienceInput(props: any) {
  return (
    <Input
      {...props}
      style={styles.input}
      textStyle={styles.inputText}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1, backgroundColor: '#47B6FF' },
  scrollContent: { flexGrow: 1 },
  banner: { width: '100%', height: 70 },
  form: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderWidth: 2,
    borderColor: '#000',
    paddingHorizontal: 28,
    paddingTop: 30,
    paddingBottom: 60,
  },
  title: {
    marginBottom: 24,
    textAlign: 'center',
    fontSize: 26,
    fontWeight: 'bold',
    color: '#F6009480',
  },
  subtitle: {
    textAlign: "center",
    paddingTop: 30,
    fontWeight: "bold",
    color: '#000',
  },
  input: {
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#000',
    backgroundColor: '#FFF',
    borderRadius: 12,
  },
  inputText: {
    fontSize: 16,
    color: '#333',
    minHeight: 40,
  },
  button: {
    marginTop: 12,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#000',
    backgroundColor: '#47B6FF',
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    marginVertical: 10,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#E6F7FF',
    borderWidth: 2,
    borderColor: '#000',
  },
  cardName: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#0277BD',
  },
  cardMessage: {
    marginTop: 8,
    fontSize: 15,
    color: '#333',
  },
});
