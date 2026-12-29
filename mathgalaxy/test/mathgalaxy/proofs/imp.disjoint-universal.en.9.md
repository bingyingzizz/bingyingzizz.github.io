# imp.disjoint-universal · implication · draft translation

**(2) $\implies$ (1).** For every $Z$,
$$\operatorname{Hom}(X, Z) = \operatorname{Hom}(h_{X}, h_{Z}) = \prod_{i} \operatorname{Hom}(h_{X_{i}}, h_{Z}) = \prod_{i} \operatorname{Hom}(X_{i}, Z),$$
so $X = \coprod X_{i}$. The Yoneda embedding is fully faithful and preserves fiber products, so monicity of $h_{X_{i}} \to h_{X}$ implies monicity of $X_{i} \to X$. When $i \ne j$, $h_{X_{i} \times_{X} X_{j}}$ is an initial sheaf, so $\operatorname{Hom}(X_{i} \times_{X} X_{j}, Z) = \operatorname{Hom}(h_{X_{i} \times_{X} X_{j}}, h_{Z})$ is a singleton, i.e. $X_{i} \times_{X} X_{j}$ is initial. For universality: given $Y \to X$, universality in the category of sheaves gives 

> continued in proofs/imp.disjoint-universal.en.10.md
