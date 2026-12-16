import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import {
  courses,
  education,
  experience,
  profile,
  skills,
} from "@/content/profile";

// Built-in Helvetica keeps the PDF small and readable by applicant
// tracking systems (no custom font files to embed or fetch).
const ACCENT = "#1E3A5F";
const TEXT = "#111827";
const MUTED = "#4B5563";

const styles = StyleSheet.create({
  page: {
    paddingVertical: 36,
    paddingHorizontal: 48,
    fontFamily: "Helvetica",
    fontSize: 10,
    lineHeight: 1.4,
    color: TEXT,
  },
  name: { fontSize: 22, lineHeight: 1.15, fontFamily: "Helvetica-Bold", color: TEXT },
  headline: { fontSize: 11, color: MUTED, marginTop: 2 },
  contact: { flexDirection: "row", flexWrap: "wrap", marginTop: 6, color: MUTED },
  contactLink: { color: ACCENT, textDecoration: "none" },
  summary: { marginTop: 10, color: TEXT },
  section: { marginTop: 12 },
  sectionTitle: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: ACCENT,
    textTransform: "uppercase",
    paddingBottom: 3,
    marginBottom: 6,
    borderBottomWidth: 0.75,
    borderBottomColor: "#D1D5DB",
  },
  entry: { marginBottom: 6 },
  entryHeader: { flexDirection: "row", justifyContent: "space-between" },
  entryTitle: { fontFamily: "Helvetica-Bold" },
  entryMeta: { color: MUTED },
  bullet: { flexDirection: "row", marginTop: 2, paddingLeft: 4 },
  bulletDot: { width: 10, color: MUTED },
  bulletText: { flex: 1 },
  skillRow: { flexDirection: "row", marginBottom: 3 },
  skillGroup: { width: 105, fontFamily: "Helvetica-Bold" },
  skillItems: { flex: 1 },
});

function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function Separator() {
  return <Text>{"\u00A0\u00A0·\u00A0\u00A0"}</Text>;
}

export default function ResumeDocument() {
  return (
    <Document
      title={`${profile.name} — Resume`}
      author={profile.name}
      subject="Resume"
    >
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.headline}>{profile.headline}</Text>
        <View style={styles.contact}>
          <Text>{profile.location}</Text>
          <Separator />
          <Link src={`mailto:${profile.email}`} style={styles.contactLink}>
            {profile.email}
          </Link>
          <Separator />
          <Link src={profile.linkedIn} style={styles.contactLink}>
            {displayUrl(profile.linkedIn)}
          </Link>
          <Separator />
          <Link src={`https://${profile.website}`} style={styles.contactLink}>
            {profile.website}
          </Link>
        </View>

        <Text style={styles.summary}>{profile.summary}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience</Text>
          {experience.map((role) => (
            <View key={`${role.title}-${role.organization}`} style={styles.entry} wrap={false}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryTitle}>{role.title}</Text>
                <Text style={styles.entryMeta}>
                  {role.start} – {role.end}
                </Text>
              </View>
              <Text style={styles.entryMeta}>
                {role.organization}
                {role.location ? `, ${role.location}` : ""}
              </Text>
              {role.bullets.map((bullet) => (
                <View key={bullet} style={styles.bullet}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>{bullet}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {education.map((entry) => (
            <View key={entry.school} style={styles.entry}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryTitle}>{entry.school}</Text>
                <Text style={styles.entryMeta}>{entry.date}</Text>
              </View>
              <Text style={styles.entryMeta}>
                {entry.credential}, {entry.location}
              </Text>
            </View>
          ))}
          {courses.map((course) => (
            <View key={course.name} style={styles.entry}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryTitle}>{course.name}</Text>
                <Text style={styles.entryMeta}>{course.date}</Text>
              </View>
              <Text style={styles.entryMeta}>{course.provider}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          {skills.map((group) => (
            <View key={group.group} style={styles.skillRow}>
              <Text style={styles.skillGroup}>{group.group}</Text>
              <Text style={styles.skillItems}>{group.items.join(", ")}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
