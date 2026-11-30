import { tool } from "langchain";
import { z } from "zod";

// Fictional university information provided in Assignment 4.
export const universityInformation = [
  {
    topic: "attendance",
    information:
      "Students must maintain a minimum attendance of 75%.",
  },
  {
    topic: "examination",
    information:
      "End-term examinations begin on December 15.",
  },
  {
    topic: "fees",
    information:
      "The semester fee payment deadline is December 5.",
  },
  {
    topic: "library",
    information:
      "The library is open from 8 AM to 10 PM.",
  },
  {
    topic: "assignments",
    information:
      "Late submissions carry a penalty of 10% per day.",
  },
  {
    topic: "scholarship",
    information:
      "Students with a CGPA above 9 are eligible to apply for a merit scholarship.",
  },
];

// Match different natural-language expressions to the six topics.
const topicAliases = {
  attendance: [
    "attendance",
    "attend",
    "present",
    "absent",
    "class attendance",
  ],
  examination: [
    "examination",
    "exam",
    "exams",
    "end-term",
    "end term",
  ],
  fees: [
    "fee",
    "fees",
    "payment",
    "tuition",
  ],
  library: [
    "library",
    "librarian",
    "library hours",
  ],
  assignments: [
    "assignment",
    "assignments",
    "submission",
    "late submission",
  ],
  scholarship: [
    "scholarship",
    "merit",
    "cgpa",
    "gpa",
  ],
};

// Normal JavaScript lookup function.
export function getUniversityInformation(topic) {
  const normalizedTopic = topic.toLowerCase().trim();

  const matchedTopic = Object.keys(topicAliases).find(
    (topicName) =>
      topicAliases[topicName].some((alias) =>
        normalizedTopic.includes(alias)
      )
  );

  if (!matchedTopic) {
    return `No university information is available for the topic "${topic}".`;
  }

  const result = universityInformation.find(
    (item) => item.topic === matchedTopic
  );

  if (!result) {
    return `No university information is available for the topic "${topic}".`;
  }

  return result.information;
}

// LangChain custom tool with Zod validation.
export const universityInformationTool = tool(
  async ({ topic }) => {
    console.log(
      `[TOOL EXECUTED] get_university_information | topic: ${topic}`
    );

    return getUniversityInformation(topic);
  },
  {
    name: "get_university_information",

    description:
      "Retrieves official fictional university information about attendance, examinations, fees, library timings, assignments, and scholarships. Use this tool whenever a student asks about university policies. Call it separately for every topic in a multi-topic question. Never invent information if no matching record exists.",

    schema: z.object({
      topic: z
        .string()
        .min(1)
        .describe(
          "The university information topic to look up, such as attendance, examination, fees, library, assignments, or scholarship."
        ),
    }),
  }
);