# imp.dominated-L1-convergence · implication · draft translation

thm.dct + prop.integrable-domination + def.ae-convergence + prop.measure-basic ⇒ cor.dominated-L1-convergence

Apply the dominated convergence theorem to the absolute value of the difference

Points where convergence fails and points where each domination inequality fails are contained in countably many null sets respectively; their union is still null. Outside this union let $n\to\infty$, obtaining $|f|\le g$, so by `prop.integrable-domination`, the terms and their limit are integrable. Also $|f_n-f|\to0$ and $|f_n-f|\le 2g$ hold almost everywhere. Applying the dominated convergence theorem to the modulus of the difference gives the conclusion.

[Chinese original](./imp.dominated-L1-convergence.md)
