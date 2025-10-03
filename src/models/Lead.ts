export interface Lead {
	id: string;
	operatorName: string;
	first: string;
	last: string;
	fullName?: string;
	phone: string;
	email: string;
	caseType: string;
	incidentDate: Date | null;
	areYouInjuredAnd: boolean | null;
	whosFaultWasTheAccident: string | null;
	didYouObtainTheOtherPartysDriversLicenseAndInsuranceInformation:
		| string
		| null;
	didYouReceiveMedicalTreatment: string | null;
	whereDidTheAccidentHappen: string | null;
	birthDate: Date | null;
	address: string | null;
	address2: string | null;
	city?: string | null;
	state: string;
	postalCode: string | null;
	summary: string;
	type:
		| "broadwayLaw"
		| "sweetJames"
		| "docketLaunch"
		| "swansonLaw"
		| "oracleLaw"
		| "larryHParker"
		| "emb"
		| "wilshireLawFirm"
		| "10xLaw"
		| "cmpLawGroup";
	send: boolean;
	files?: string[];
	source: string | null;
	compaign: string | null;
	mobile: string | null;
	sourceFirm: string | null;
	active: boolean;
	updatedOn?: Date | null;
	updatedBy?: string | null;
	creationBy: string;
	creationOn: Date;
}
