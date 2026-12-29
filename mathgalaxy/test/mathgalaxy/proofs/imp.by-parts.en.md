# imp.by-parts · implication · draft translation

thm.ftc-riemann-part2 + thm.derivative-rules + prop.integrable-examples + prop.riemann-product + prop.differentiable-implies-continuous + prop.integral-linear + thm.evt + cor.heine-borel ⇒ prop.integration-by-parts

The product rule and Newton–Leibniz $\implies$ integration by parts

Suppose $F, G$ are differentiable and $F', G'$ integrable. The product rule gives

$$(FG)' = F'G + FG'$$

Differentiability makes $F,G$ continuous on the compact interval, so both are Riemann integrable. The extreme value theorem also gives boundedness. By `prop.riemann-product`, $F'G$ and $FG'$ are separately integrable and so is their sum $(FG)'$. By Newton–Leibniz and linearity of integration,

> continued in proofs/imp.by-parts.en.2.md
