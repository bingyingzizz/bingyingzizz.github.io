# imp.chain-rule-multi · implication · draft translation

def.total-differential + def.jacobian + prop.differential-directions + def.matrix-operations + def.bounded-operator ⇒ thm.chain-rule-multi

Definition of differentiability $\implies$ the chain rule (composition of linear maps)

Write $L := Df(a)$, $M := Dg(b)$, where $b = f(a)$. By the definition of differentiability there exist functions $\varepsilon, \eta$ (both zero at the origin) such that

$$f(a + h) = f(a) + L(h) + \varepsilon(h)\,\|h\|, \qquad \|\varepsilon(h)\| \to 0;$$
$$g(b + k) = g(b) + M(k) + \eta(k)\,\|k\|, \qquad \|\eta(k)\| \to 0.$$

**Step 1: estimate $k := f(a+h) - f(a)$.** By the first equation,

> continued in proofs/imp.chain-rule-multi.en.2.md
