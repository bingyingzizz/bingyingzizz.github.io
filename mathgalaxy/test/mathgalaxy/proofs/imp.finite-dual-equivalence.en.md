# imp.finite-dual-equivalence · implication · draft translation

prop.evaluation-bidual + prop.dual-map-laws + prop.dual-basis-expansion ⇒ prop.finite-dual-equivalence

Check the naturality square on every functional

Contravariance of dual maps ensures that $D$ and $D^{\mathrm{op}}$ are both functors, so the composite $D\circ D^{\mathrm{op}}$ is covariant and sends $T$ to $T^{\ast\ast}$. Given $T:V\to W$, $v\in V$ and $\psi\in W^{\ast}$, we have
$$(T^{\ast\ast}\eta_V(v))(\psi)=\eta_V(v)(T^{\ast}\psi)=\psi(Tv)=\eta_W(Tv)(\psi),$$
which proves naturality.

> continued in proofs/imp.finite-dual-equivalence.en.2.md
