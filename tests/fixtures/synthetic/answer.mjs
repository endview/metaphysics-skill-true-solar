// Contract fixtures only; these labels do not evaluate the quality of an interpretation.
export function answerFor(claim_id) {
  return {primary_claim_id:claim_id,counter_reading:'Synthetic counter-evidence is retained for contract testing.',
    change_conditions:['A different valid candidate can reverse the synthetic reading.'],next_step_claim_id:null};
}
