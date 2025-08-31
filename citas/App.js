import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Tab = createBottomTabNavigator();

/* ==== COMPONENTES REUTILIZABLES ==== */
const SectionTitle = ({ children }) => (
  <Text style={styles.sectionTitle}>{children}</Text>
);

// Botón primario (principal)
const PrimaryButton = ({ label, onPress, icon }) => (
  <TouchableOpacity style={styles.buttonPrimary} onPress={onPress}>
    {icon && <Ionicons name={icon} size={20} color="#fff" style={styles.buttonIcon} />}
    <Text style={styles.buttonPrimaryText}>{label}</Text>
  </TouchableOpacity>
);

// Botón secundario
const SecondaryButton = ({ label, onPress, icon }) => (
  <TouchableOpacity style={styles.buttonSecondary} onPress={onPress}>
    {icon && <Ionicons name={icon} size={20} color="#6A0DAD" style={styles.buttonIcon} />}
    <Text style={styles.buttonSecondaryText}>{label}</Text>
  </TouchableOpacity>
);

// Botón de icono flotante (FAB)
const FloatingActionButton = ({ icon, onPress }) => (
  <TouchableOpacity style={styles.fab} onPress={onPress}>
    <Ionicons name={icon} size={24} color="#fff" />
  </TouchableOpacity>
);

// Botón de acción rápida
const QuickActionButton = ({ label, icon, onPress }) => (
  <TouchableOpacity style={styles.quickActionButton} onPress={onPress}>
    <View style={styles.quickActionIconContainer}>
      <Ionicons name={icon} size={24} color="#6A0DAD" />
    </View>
    <Text style={styles.quickActionText}>{label}</Text>
  </TouchableOpacity>
);

const InputField = ({ placeholder, multiline, value, onChangeText }) => (
  <TextInput
    style={[styles.input, multiline && { height: 100, textAlignVertical: 'top' }]}
    placeholder={placeholder}
    placeholderTextColor="#aaa"
    multiline={multiline}
    value={value}
    onChangeText={onChangeText}
  />
);

const Card = ({ label, title, desc, image, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
    <View style={styles.card}>
      <View style={styles.cardText}>
        <Text style={styles.cardLabel}>{label}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDesc}>{desc}</Text>
      </View>
      <Image source={{ uri: image }} style={styles.cardImage} />
    </View>
  </TouchableOpacity>
);

/* ==== HOME SCREEN ==== */
function HomeScreen({ navigation }) {
  const handleQuickAction = (action) => {
    switch(action) {
      case 'careers':
        navigation.navigate('Carreras');
        break;
      case 'contact':
        navigation.navigate('Contacto');
        break;
      case 'admissions':
        navigation.navigate('Admisiones');
        break;
      case 'events':
        Alert.alert('Próximamente', 'La sección de eventos estará disponible pronto.');
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>🎓 Bienvenido a ISUJ</Text>
        <Text style={styles.subtitle}>
          Explora nuestros programas académicos y descubre tu camino hacia el
          éxito en el Instituto Superior Universitario Japón.
        </Text>

        {/* Botones de acción rápida */}
        <SectionTitle>Acciones Rápidas</SectionTitle>
        <View style={styles.quickActionsContainer}>
          <QuickActionButton 
            label="Carreras" 
            icon="school-outline" 
            onPress={() => handleQuickAction('careers')} 
          />
          <QuickActionButton 
            label="Contacto" 
            icon="mail-outline" 
            onPress={() => handleQuickAction('contact')} 
          />
          <QuickActionButton 
            label="Admisiones" 
            icon="document-text-outline" 
            onPress={() => handleQuickAction('admissions')} 
          />
          <QuickActionButton 
            label="Eventos" 
            icon="calendar-outline" 
            onPress={() => handleQuickAction('events')} 
          />
        </View>

        <SectionTitle>Destacados</SectionTitle>

        <Card
          label="Próximo Evento"
          title="Feria de Carreras 2024"
          desc="Conéctate con empresas líderes y explora oportunidades laborales."
          image="https://itsjapon.edu.ec/wp-content/uploads/2023/03/df28c4eb-3140-4a6f-8afd-8bd8b40c19fa.jpg"
          onPress={() => Alert.alert('Feria de Carreras', 'Este evento se realizará el 15 de Noviembre de 2024')}
        />
        
        <Card
          label="Fechas Importantes"
          title="Inscripciones Abiertas"
          desc="Inscríbete antes de que se agoten los cupos."
          image="https://itsjapon.edu.ec/wp-content/uploads/2024/01/416859939_1166702504462642_275578963355579578_n.jpg"
          onPress={() => navigation.navigate('Admisiones')}
        />
        
        <Card
          label="Éxito Estudiantil"
          title="Graduate en menos de 4 años"
          desc="Con nuestro programa acelerado, tu futuro llega más rápido."
          image="https://itsjapon.edu.ec/wp-content/uploads/2022/06/BGST4-1080x675.jpg"
          onPress={() => Linking.openURL('https://itsjapon.edu.ec')}
        />

        {/* Botones de llamada a la acción */}
        <View style={styles.ctaContainer}>
          <PrimaryButton 
            label="Solicitar Información" 
            icon="information-circle-outline"
            onPress={() => navigation.navigate('Contacto')} 
          />
          <SecondaryButton 
            label="Ver Video Institucional" 
            icon="play-circle-outline"
            onPress={() => Linking.openURL('https://youtube.com')} 
          />
        </View>
      </ScrollView>

      {/* Botón flotante para contacto rápido */}
      <FloatingActionButton 
        icon="chatbubble-ellipses-outline" 
        onPress={() => navigation.navigate('Contacto')} 
      />
    </SafeAreaView>
  );
}

/* ==== CAREERS SCREEN ==== */
function CareersScreen() {
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState("");

  const careers = [
    { name: "Administración de Empresas", icon: "business-outline", details: "Finanzas, marketing, recursos humanos y más.", image: "https://itca.edu.ec/wp-content/uploads/2023/10/itca-carrera-002.jpg", extraInfo: "Prepárate para liderar organizaciones." },
    { name: "Ingeniería en Sistemas", icon: "code-slash-outline", details: "Programación, software, redes.", image: "https://www.fullcodetech.com/blog/wp-content/uploads/2021/03/practicas-desarollo-software.jpg", extraInfo: "Diseña soluciones tecnológicas innovadoras." },
    { name: "Mecánica Automotriz", icon: "car-outline", details: "Diagnóstico y mantenimiento de vehículos.", image: "https://istct.edu.ec/portal/nuevo/wp-content/uploads/sites/2/2019/02/AmbientesMECANICA-07.jpg", extraInfo: "Trabaja en talleres especializados." },
    { name: "Enfermería", icon: "medkit-outline", details: "Cuidado clínico y promoción de la salud.", image: "https://www.fundaciontierranueva.org.ec/wp-content/uploads/2021/05/DSC_0313-900x500.jpg", extraInfo: "Atiende en hospitales y clínicas." },
  ];

  const filteredCareers = careers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleCareerAction = (action, career) => {
    switch(action) {
      case 'more_info':
        Alert.alert('Información', `Más información sobre ${career.name} será enviada a tu correo.`);
        break;
      case 'apply':
        Alert.alert('Admisiones', `Serás redirigido al proceso de admisión para ${career.name}`);
        // Aquí normalmente navegarías a la pantalla de admisiones
        break;
      case 'share':
        Alert.alert('Compartir', `Compartiendo información sobre ${career.name}`);
        // Aquí implementarías la lógica para compartir
        break;
    }
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Carreras</Text>

      {/* Buscador */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#888" />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar carreras..."
          placeholderTextColor="#aaa"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Ionicons name="close-circle" size={20} color="#888" />
          </TouchableOpacity>
        )}
      </View>

      {/* Lista */}
      <FlatList
        data={filteredCareers}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              setSelectedCareer(item);
              setModalVisible(true);
            }}
          >
            <View style={styles.careerItem}>
              <Ionicons name={item.icon} size={28} color="#6A0DAD" />
              <View style={styles.textContainer}>
                <Text style={styles.careerName}>{item.name}</Text>
                <Text style={styles.careerDescription}>{item.details}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Modal de detalle */}
      {selectedCareer && (
        <Modal animationType="slide" transparent visible={modalVisible}>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <TouchableOpacity 
                style={styles.modalCloseButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
              
              <Image source={{ uri: selectedCareer.image }} style={styles.modalImage} />
              <Text style={styles.modalTitle}>{selectedCareer.name}</Text>
              <Text style={styles.modalDetails}>{selectedCareer.details}</Text>
              <Text style={styles.modalExtraInfo}>{selectedCareer.extraInfo}</Text>
              
              <View style={styles.modalActions}>
                <SecondaryButton 
                  label="Más Información" 
                  icon="information-circle-outline"
                  onPress={() => handleCareerAction('more_info', selectedCareer)} 
                />
                <PrimaryButton 
                  label="Postularme" 
                  icon="school-outline"
                  onPress={() => handleCareerAction('apply', selectedCareer)} 
                />
                <SecondaryButton 
                  label="Compartir" 
                  icon="share-social-outline"
                  onPress={() => handleCareerAction('share', selectedCareer)} 
                />
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

/* ==== CONTACT SCREEN ==== */
function ContactScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert('Error', 'Por favor completa los campos obligatorios');
      return;
    }
    
    Alert.alert(
      'Mensaje Enviado',
      'Gracias por contactarnos. Te responderemos a la brevedad posible.',
      [{ text: 'OK', onPress: () => {
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }}]
    );
  };

  const handleCall = () => {
    Linking.openURL('tel:+593123456789');
  };

  const handleWhatsApp = () => {
    Linking.openURL('whatsapp://send?phone=593987654321');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:info@isuj.edu.ec');
  };

  const handleLocation = () => {
    Linking.openURL('https://maps.app.goo.gl/example');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.pageTitle}>Contacto</Text>
        
        <SectionTitle>Información de Contacto</SectionTitle>
        <View style={styles.contactMethods}>
          <TouchableOpacity style={styles.contactMethod} onPress={handleCall}>
            <Ionicons name="call-outline" size={24} color="#6A0DAD" />
            <Text style={styles.contactText}>(02) 123-4567</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.contactMethod} onPress={handleWhatsApp}>
            <Ionicons name="logo-whatsapp" size={24} color="#25D366" />
            <Text style={styles.contactText}>+593 98 765 4321</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.contactMethod} onPress={handleEmail}>
            <Ionicons name="mail-outline" size={24} color="#6A0DAD" />
            <Text style={styles.contactText}>info@isuj.edu.ec</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.contactMethod} onPress={handleLocation}>
            <Ionicons name="location-outline" size={24} color="#6A0DAD" />
            <Text style={styles.contactText}>Av. Principal 123, Quito</Text>
          </TouchableOpacity>
        </View>

        <SectionTitle>Formulario de Contacto</SectionTitle>
        <InputField 
          placeholder="Nombre completo *" 
          value={name}
          onChangeText={setName}
        />
        <InputField 
          placeholder="Correo electrónico *" 
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <InputField 
          placeholder="Teléfono" 
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <InputField 
          placeholder="Mensaje *" 
          multiline={true}
          value={message}
          onChangeText={setMessage}
        />
        
        <PrimaryButton 
          label="Enviar Mensaje" 
          icon="send-outline"
          onPress={handleSubmit} 
        />
        
        <SecondaryButton 
          label="Programar Visita" 
          icon="calendar-outline"
          onPress={() => Alert.alert('Programar Visita', 'Esta función estará disponible pronto')} 
        />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ==== ADMISSIONS SCREEN ==== */
function AdmissionsScreen() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    program: '',
    name: '',
    email: '',
    phone: '',
    education: ''
  });

  const programs = [
    "Administración de Empresas",
    "Ingeniería en Sistemas",
    "Mecánica Automotriz",
    "Enfermería"
  ];

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    Alert.alert(
      '¡Solicitud Enviada!',
      'Hemos recibido tu información de admisión. Nos contactaremos contigo pronto.',
      [{ text: 'OK', onPress: () => setStep(1) }]
    );
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <View>
            <Text style={styles.stepTitle}>Paso 1: Selecciona un programa</Text>
            {programs.map((program, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.programOption,
                  formData.program === program && styles.selectedProgram
                ]}
                onPress={() => setFormData({...formData, program})}
              >
                <Text>{program}</Text>
                {formData.program === program && (
                  <Ionicons name="checkmark-circle" size={20} color="#6A0DAD" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        );
      case 2:
        return (
          <View>
            <Text style={styles.stepTitle}>Paso 2: Información personal</Text>
            <InputField 
              placeholder="Nombre completo *" 
              value={formData.name}
              onChangeText={(text) => setFormData({...formData, name: text})}
            />
            <InputField 
              placeholder="Correo electrónico *" 
              value={formData.email}
              onChangeText={(text) => setFormData({...formData, email: text})}
              keyboardType="email-address"
            />
            <InputField 
              placeholder="Teléfono *" 
              value={formData.phone}
              onChangeText={(text) => setFormData({...formData, phone: text})}
              keyboardType="phone-pad"
            />
          </View>
        );
      case 3:
        return (
          <View>
            <Text style={styles.stepTitle}>Paso 3: Información académica</Text>
            <InputField 
              placeholder="Último nivel de estudios *" 
              value={formData.education}
              onChangeText={(text) => setFormData({...formData, education: text})}
            />
            <Text style={styles.stepInfo}>
              Nos contactaremos para solicitar tus documentos
            </Text>
          </View>
        );
      case 4:
        return (
          <View>
            <Text style={styles.stepTitle}>Paso 4: Revisar y enviar</Text>
            <View style={styles.reviewContainer}>
              <Text style={styles.reviewText}><Text style={styles.reviewLabel}>Programa:</Text> {formData.program}</Text>
              <Text style={styles.reviewText}><Text style={styles.reviewLabel}>Nombre:</Text> {formData.name}</Text>
              <Text style={styles.reviewText}><Text style={styles.reviewLabel}>Email:</Text> {formData.email}</Text>
              <Text style={styles.reviewText}><Text style={styles.reviewLabel}>Teléfono:</Text> {formData.phone}</Text>
              <Text style={styles.reviewText}><Text style={styles.reviewLabel}>Estudios:</Text> {formData.education}</Text>
            </View>
          </View>
        );
      default:
        return <Text>Paso no válido</Text>;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.pageTitle}>Proceso de Admisión</Text>
        
        {/* Indicador de progreso */}
        <View style={styles.progressContainer}>
          {[1, 2, 3, 4].map(i => (
            <View key={i} style={styles.stepIndicator}>
              <View style={[
                styles.stepCircle,
                i <= step ? styles.stepActive : styles.stepInactive
              ]}>
                <Text style={i <= step ? styles.stepTextActive : styles.stepTextInactive}>
                  {i}
                </Text>
              </View>
              {i < 4 && <View style={[
                styles.stepLine,
                i < step && styles.stepLineActive
              ]} />}
            </View>
          ))}
        </View>

        {renderStep()}

        <View style={styles.navigationButtons}>
          {step > 1 && (
            <SecondaryButton 
              label="Atrás" 
              icon="arrow-back"
              onPress={prevStep} 
            />
          )}
          
          {step < 4 ? (
            <PrimaryButton 
              label="Siguiente" 
              icon="arrow-forward"
              onPress={nextStep} 
            />
          ) : (
            <PrimaryButton 
              label="Enviar Solicitud" 
              icon="checkmark-done"
              onPress={handleSubmit} 
            />
          )}
        </View>

        <SecondaryButton 
          label="Descargar Requisitos" 
          icon="download-outline"
          onPress={() => Alert.alert('Descargar', 'Esta función estará disponible pronto')} 
        />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ==== APP ==== */
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { backgroundColor: "#fff", paddingBottom: 5, height: 65 },
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === "Inicio") iconName = "home";
            else if (route.name === "Carreras") iconName = "briefcase";
            else if (route.name === "Contacto") iconName = "call";
            else if (route.name === "Admisiones") iconName = "school";
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "#6A0DAD",
          tabBarInactiveTintColor: "#999",
        })}
      >
        <Tab.Screen name="Inicio" component={HomeScreen} />
        <Tab.Screen name="Carreras" component={CareersScreen} />
        <Tab.Screen name="Contacto" component={ContactScreen} />
        <Tab.Screen name="Admisiones" component={AdmissionsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

/* ==== ESTILOS ACTUALIZADOS ==== */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 15 },
  scrollContent: { paddingBottom: 100 },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center", color: "#6A0DAD", marginBottom: 10 },
  subtitle: { fontSize: 15, textAlign: "center", marginVertical: 10, color: "#555", lineHeight: 22 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginVertical: 15, color: "#333" },
  card: { flexDirection: "row", backgroundColor: "#f9f9f9", borderRadius: 16, marginBottom: 15, overflow: "hidden", elevation: 3 },
  cardText: { flex: 2, padding: 12 },
  cardLabel: { fontSize: 13, color: "#777" },
  cardTitle: { fontSize: 16, fontWeight: "bold", marginTop: 2 },
  cardDesc: { fontSize: 13, color: "#444", marginTop: 4 },
  cardImage: { width: 120, height: "100%", resizeMode: "cover" },
  pageTitle: { fontSize: 24, fontWeight: "bold", marginBottom: 15, textAlign: "center", color: "#6A0DAD" },
  searchContainer: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "#f1f1f1", 
    borderRadius: 10, 
    paddingHorizontal: 10, 
    marginBottom: 15 
  },
  searchInput: { flex: 1, height: 40, fontSize: 16, color: "#333", marginLeft: 8 },
  careerItem: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 15, 
    backgroundColor: "#fafafa", 
    borderRadius: 10, 
    padding: 12, 
    elevation: 2 
  },
  careerName: { fontSize: 16, fontWeight: "bold", color: "#333" },
  careerDescription: { fontSize: 14, color: "#555", marginTop: 4 },
  textContainer: { flex: 1, marginLeft: 12 },
  modalContainer: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "rgba(0, 0, 0, 0.5)" 
  },
  modalContent: { 
    width: "90%", 
    backgroundColor: "#fff", 
    borderRadius: 14, 
    padding: 20, 
    alignItems: "center", 
    elevation: 6,
    maxHeight: "80%"
  },
  modalCloseButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
    padding: 5
  },
  modalTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 10, color: "#6A0DAD", textAlign: 'center' },
  modalDetails: { fontSize: 16, color: "#555", marginBottom: 10, textAlign: "center" },
  modalExtraInfo: { fontSize: 14, color: "#555", marginBottom: 20, textAlign: "center" },
  modalImage: { width: "100%", height: 180, resizeMode: "cover", borderRadius: 10, marginBottom: 20 },
  modalActions: {
    width: '100%',
    gap: 10
  },
  buttonPrimary: { 
    backgroundColor: "#6A0DAD", 
    padding: 15, 
    borderRadius: 12, 
    alignItems: "center", 
    width: "100%",
    flexDirection: 'row',
    justifyContent: 'center'
  },
  buttonPrimaryText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  buttonSecondary: { 
    backgroundColor: "transparent", 
    padding: 15, 
    borderRadius: 12, 
    alignItems: "center", 
    width: "100%",
    borderWidth: 1,
    borderColor: "#6A0DAD",
    flexDirection: 'row',
    justifyContent: 'center'
  },
  buttonSecondaryText: { color: "#6A0DAD", fontWeight: "bold", fontSize: 16 },
  buttonIcon: {
    marginRight: 8
  },
  input: { 
    height: 40, 
    borderColor: "#6A0DAD", 
    borderWidth: 1, 
    borderRadius: 8, 
    paddingHorizontal: 10, 
    marginBottom: 15, 
    backgroundColor: "#fff", 
    color: "#333" 
  },
  // Nuevos estilos
  quickActionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  quickActionButton: {
    width: '48%',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10
  },
  quickActionIconContainer: {
    backgroundColor: '#f0e6ff',
    padding: 12,
    borderRadius: 50,
    marginBottom: 8
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center'
  },
  ctaContainer: {
    gap: 10,
    marginTop: 15
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#6A0DAD',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5
  },
  contactMethods: {
    marginBottom: 20
  },
  contactMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  contactText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333'
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 10
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  stepCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center'
  },
  stepActive: {
    backgroundColor: '#6A0DAD'
  },
  stepInactive: {
    backgroundColor: '#e0e0e0'
  },
  stepTextActive: {
    color: 'white',
    fontWeight: 'bold'
  },
  stepTextInactive: {
    color: '#888'
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 5
  },
  stepLineActive: {
    backgroundColor: '#6A0DAD'
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333'
  },
  stepInfo: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 5
  },
  programOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10
  },
  selectedProgram: {
    borderColor: '#6A0DAD',
    backgroundColor: '#f9f5ff'
  },
  navigationButtons: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 20
  },
  reviewContainer: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8
  },
  reviewLabel: {
    fontWeight: 'bold',
    color: '#333'
  },
  reviewText: {
    marginBottom: 8,
    fontSize: 16
  }
});