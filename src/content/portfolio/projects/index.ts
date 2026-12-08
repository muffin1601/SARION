import type { Project } from "../types";
import { sarion } from "./sarion";
import { enterpriseErp } from "./enterprise-erp";
import { enterpriseCrm } from "./enterprise-crm";
import { fieldOperations } from "./field-operations";
import { commercePricing } from "./commerce-pricing";
import { commercePlatform } from "./commerce-platform";
import { aiKnowledgeCopilot } from "./ai-knowledge-copilot";
import { sarionStudio } from "./sarion-studio";
import { sarionOs } from "./sarion-os";
import { sarionStays } from "./sarion-stays";
import { productCustomizer } from "./product-customizer";

/**
 * Every case study. To add a project: create a file in this folder exporting a
 * `Project`, import it here, and add it to the array. Display order is `rank`.
 */
export const PROJECTS: Project[] = [
  sarion,
  enterpriseErp,
  enterpriseCrm,
  fieldOperations,
  commercePricing,
  aiKnowledgeCopilot,
  commercePlatform,
  sarionStudio,
  sarionOs,
  sarionStays,
  productCustomizer,
].sort((a, b) => a.rank - b.rank);
