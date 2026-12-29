# imp.yoneda-embedding · implication · draft translation

prop.natural-iso-pointwise + lem.yoneda + thm.presheaf-limits-colimits + prop.representable-preserves-limits ⇒ prop.yoneda-embedding

The Yoneda bijection gives full faithfulness, and pointwise comparison gives preservation of limits

For $f:X\to Y$, put $(h_f)_Z(u)=fu$. Associativity gives naturality in $Z$, and we have $h_{gf}=h_g h_f$ and $h_{1_X}=1_{h_X}$, so this defines a functor. Applying the Yoneda lemma to the opposite category gives a natural bijection $\operatorname{Nat}(h_X,h_Y)\cong h_Y(X)=\operatorname{Hom}(X,Y)$. Its inverse sends $f$ to postcomposition $h_f$, so the embedding is fully faithful.

> continued in proofs/imp.yoneda-embedding.en.2.md
