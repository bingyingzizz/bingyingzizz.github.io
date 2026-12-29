# imp.gram-schmidt · implication · draft translation

def.orthonormal-family + def.orthonormal-basis-algebraic + def.linear-independence + def.linear-span + def.inner-product + def.induced-norm ⇒ thm.gram-schmidt

Successively subtract the orthogonal components and normalize

The empty family requires no action. Otherwise induct on $j$. For $j = 1$, take $e_1 := v_1 / \|v_1\|$ ($v_1 \ne 0$, by linear independence).

Induction step: suppose an orthonormal family $e_1, \ldots, e_{j-1}$ has been constructed, spanning $\operatorname{span}(v_1, \ldots, v_{j-1})$. First remove from $v_j$ its components in the previously chosen directions, setting

$$w_j := v_j - \sum_{i=1}^{j-1} \langle v_j, e_i \rangle\, e_i.$$

> continued in proofs/imp.gram-schmidt.en.2.md
