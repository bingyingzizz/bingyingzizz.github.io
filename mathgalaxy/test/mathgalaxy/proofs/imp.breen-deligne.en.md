# imp.breen-deligne · implication · draft translation

thm.breen-deligne-groups + thm.giraud + prop.free-abelian-sheaf-adjunction + prop.abelian-sheafification-exact + def.resolution ⇒ thm.breen-deligne

Take the functorial resolution sectionwise, then sheafify

By `thm.giraud`, choose a small site presenting the Grothendieck topos. For each object $U$, take its group of sections $M(U)$ and apply the functorial resolution from the external input `thm.breen-deligne-groups`. The differential and augmentation are natural in restriction maps, giving an objectwise exact augmented complex of abelian presheaves. By `prop.abelian-sheafification-exact`, termwise abelian sheafification preserves exactness, and the final term $M$ is already a sheaf and is unchanged.

> continued in proofs/imp.breen-deligne.en.2.md
