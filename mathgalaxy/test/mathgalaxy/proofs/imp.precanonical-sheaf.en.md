# imp.precanonical-sheaf · implication · draft translation

def.pretopos + def.precanonical-topology + prop.precanonical-site + thm.sheaf-descent + prop.regular-epi-kernel-pair ⇒ prop.precanonical-sheaf

Reducing the sheaf condition to conditions on coproducts and quotients

By `def.precanonical-topology`, let the covering family be $(X_{i} \to X)_{i \in I}$ (finite and $\coprod_{i}X_{i} \to X$ epic). By `prop.precanonical-site` and `thm.sheaf-descent`, the sheaf condition for every such family is that
$$F(X) \to \prod_{i}F(X_{i}) \rightrightarrows \prod_{i,j}F(X_{i}\times_{X}X_{j})$$
is an equalizer. Use the properties in `def.pretopos`: finite coproducts disjoint and universal, epimorphisms regular and universal, and equivalence relations effective.

> continued in proofs/imp.precanonical-sheaf.en.2.md
