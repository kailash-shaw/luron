import { Injectable } from '@angular/core';

@Injectable( {
  providedIn: 'root'
} )
export class HelperService {

  constructor() { }
  /***:- print validation message -:****/
  validationMessage() {
    return {
      /***:- add inspection validation-:***/
      reason: [
        { type: 'required', message: 'Please select the cash payout reason.' },
      ],
      expence_amount: [
        { type: 'required', message: 'Please enter the expenses amount.' },
      ],
      receive_amount: [
        { type: 'required', message: 'Please enter the received amount.' },
      ],
      paid_amount: [
        { type: 'required', message: 'Please enter the cash payout amount.' },
      ],
      fund_amount: [
        { type: 'required', message: 'Please enter the price to be send.' },
      ],
      notes: [
        { type: 'required', message: 'Please enter the notes.' },
      ],
      code: [
        { type: 'required', message: 'Please enter the correct collection pin.' },
      ],
      sender_name: [
        { type: 'required', message: 'Please enter the sender full name.' },
      ],
      sender_contact_no: [
        { type: 'required', message: 'Please enter the sender contact number.' },
      ],
      sender_address: [
        { type: 'required', message: 'Please enter the sender address.' },
      ],
      price_to_send: [
        { type: 'required', message: 'please enter the price to be send.' },
      ],

      recipient_name: [
        { type: 'required', message: 'Please enter the recipient name.' },
      ],
      recipient_contact_no: [
        { type: 'required', message: 'Please enter the recipient contact number.' },
      ],
      recipient_passport: [
        { type: 'required', message: 'please enter the recipient passport number.' },
      ],
      recipient_branch_id: [
        { type: 'required', message: 'Please select the recipient branch name.' },
      ],
      recipient_agent_id: [
        { type: 'required', message: 'please select the recipient agent name.' },
      ],
      platform_commission: [
        { type: 'required', message: 'The enter  the receivable amount.' },
      ],
      doc_verified: [
        { type: 'required', message: 'Please select the document verified.' },
      ],







      mobile: [
        { type: 'required', message: 'The Phone number is required.' },
        {
          type: 'minlength',
          message: 'The phone number must be numbers only.'
        },
        {
          type: 'maxlength',
          message: 'The phone number must be 10 digit long.'
        },
        {
          type: 'pattern',
          message: 'The phone number must be numbers only.'
        }
      ],
      email: [
        { type: 'required', message: 'Please enter the user name.' },
        {
          type: 'pattern',
          message: 'Please enter the valid email format'
        }
      ],
      password: [
        { type: 'required', message: 'The password is required.' },
        {
          type: 'minlength',
          message: 'The password should be minimum 4 digit long.'
        },
        {
          type: 'maxlength',
          message: 'The password should be at least 4 digit long.'
        },
        {
          type: 'pattern',
          message: 'Please enter only number value.'
        }
      ],
    };
  }
}
