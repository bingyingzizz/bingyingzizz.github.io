# imp.derived-lagrange-from-sylow · implication (derived) · draft translation

thm.fundamental-arithmetic + prop.sylow-existence + prop.sylow-containment ⇒ thm.lagrange

Comparing prime exponents using Sylow subgroups (dependent on the known Lagrange theorem)

Fix a prime $p$ and write $b=\operatorname{ord}_p(|H|)$ and $a=\operatorname{ord}_p(|G|)$. By the existence of Sylow subgroups, $H$ has a subgroup of order $p^b$, say $Q$. It is also a subgroup of $G$ of $p$-power order. Thus by the containment theorem for Sylow subgroups it lies in a Sylow subgroup of $G$ of order $p^a$. Consequently $p^b\le p^a$, hence $b\le a$. Comparing prime exponents by the fundamental theorem of arithmetic yields $|H|\mid |G|$.

> continued in proofs/imp.derived-lagrange-from-sylow.en.2.md
