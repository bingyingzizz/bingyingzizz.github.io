# imp.tor-balanced · implication · draft translation

prop.tor-welldefined + prop.free-flat + thm.comparison-theorem + thm.long-exact + def.bicomplex + def.total-complex + prop.tensor-right-exact + prop.balanced-tensor-universal ⇒ prop.tor-balanced

Compare the total tensor complex using the two augmentations

Reverse the signs of the chain degrees in the `def.bicomplex` and use the direct-sum total-complex sign convention of `def.total-complex` (parity is unchanged) to take $T_n=\bigoplus_{p+q=n}P_p\otimes Q_q$, with differential $d_P+(-1)^p d_Q$. By `prop.free-flat` each $P_p$ is flat, so the augmentation along $Q$, $T\to P\otimes N$, is degreewise surjective and every vertical column of its kernel is exact.

> continued in proofs/imp.tor-balanced.en.2.md
