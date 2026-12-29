# imp.henkin-completeness · implication · draft translation

First add just one sentence. Let $T$ be a consistent sentence set with fresh constant $c$ outside the current language. If adjoining $\exists x\,\theta\to\theta[c/x]$ makes it inconsistent, by the deduction theorem $T$ derives the negation of that implication. By propositional tautologies $T$ derives both $\exists x\,\theta$ and $\neg\theta[c/x]$. Applying the fresh-constant-to-variable lemma to the latter gives $T\vdash\forall x\,\neg\theta$. The former is exactly $\neg\forall x\,\neg\theta$, a contradiction; by the same lemma $T$ remains consistent in the language after adding $c$.

> continued in proofs/imp.henkin-completeness.en.5.md
