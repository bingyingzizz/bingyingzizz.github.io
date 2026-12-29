# imp.lebesgue-set · implication · draft translation

def.limsup-filter + thm.lebesgue-differentiation + def.lebesgue-set + prop.measure-basic + prop.nonnegative-integral-order + prop.L1-vector-space + def.null-set + thm.completion ⇒ thm.lebesgue-set-full

Simultaneous application of the differentiation theorem to a countable dense set of constants

**① Apply the differentiation theorem once for each complex number $c$.** Fix $c \in \mathbb{C}$ and apply the differentiation theorem to $h(x) = |f(x) - c|$ (which belongs to $L^{1}_{loc}$). There is a null set $E_c$ such that for $x \notin E_c$,

$$\lim_{r\to0} \frac{1}{m(B(x, r))} \int_{B(x, r)} |f(y) - c| dy = |f(x) - c|$$

> continued in proofs/imp.lebesgue-set.en.2.md
