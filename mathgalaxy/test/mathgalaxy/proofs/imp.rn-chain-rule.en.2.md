# imp.rn-chain-rule · implication · draft translation

By the positive-measure change-of-measure proof in `prop.rn-change-of-measure`, choose everywhere finite nonnegative densities $h_\pm=d\nu^\pm/d\mu$, and $d\nu/d\mu=h_+-h_-$ almost everywhere by the Jordan decomposition and uniqueness of density. Similarly choose a nonnegative finite-valued density $k=d\mu/d\lambda$.

**Chain rule.** For any measurable set $E$, apply the nonnegative-function identity for positive measures in `prop.rn-change-of-measure` to $u=\mathbf1_E h_\pm$ to obtain

$$\nu^\pm(E)=\int_E h_\pm\,d\mu=\int_E h_\pm k\,d\lambda.$$

> continued in proofs/imp.rn-chain-rule.en.3.md
