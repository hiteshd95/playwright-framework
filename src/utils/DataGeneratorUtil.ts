import {faker} from '@faker-js/faker';

export interface GenerateUserIdentity{
    firstName: string;
    lastName: string;
    zipcode: string;
};

export function generateSixDigitZipcode():string{
    return faker.location.zipCode("######");
};

export function generateUserIdentity(): GenerateUserIdentity{
    return {
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        zipcode: generateSixDigitZipcode()
    };
};