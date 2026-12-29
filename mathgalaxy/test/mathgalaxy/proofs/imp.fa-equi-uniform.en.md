# imp.fa-equi-uniform · implication · draft translation

def.equicontinuous + def.compact + def.uniformly-equicontinuous ⇒ thm.equicontinuous-uniform

Choose the minimum radius in a finite subcover

The conclusion is automatic on the empty space. Suppose $K$ is nonempty and fix $\varepsilon>0$. For each $a\in K$ choose $r_a>0$ such that whenever $\delta(z,a)<2r_a$ we have $d(f(z),f(a))<\varepsilon/2$ for all $f\in\mathcal H$.

By compactness take a finite subcover by balls $B(a_i,r_{a_i})$ and put $r=\min_i r_{a_i}>0$. If $\delta(x,y)<r$ choose a ball $B(a_i,r_{a_i})$ containing $x$. Then $\delta(y,a_i)<2r_{a_i}$. For all $f\in\mathcal H$ applying the triangle inequality through $f(a_i)$ yields $d(f(x),f(y))<\varepsilon$.

> continued in proofs/imp.fa-equi-uniform.en.2.md
