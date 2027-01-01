# imp.gaussian-integers-euclidean · implication · reviewed translation

def.gaussian-integer-norm + def.euclidean-domain + prop.complex-field ⇒ prop.gaussian-integers-euclidean

Round the coordinates of the complex quotient

Take $z=a+bi,w=c+di$. Then $z-w=(a-c)+(b-d)i$ and $zw=(ac-bd)+(ad+bc)i$, with integer coefficients. Hence $\mathbb Z[i]$ is a unital subring of the complex field, and therefore an integral domain. By multiplicativity of complex conjugation, $N(zw)=N(z)N(w)$, and nonzero elements have positive integer norms.

Given $a,b\in\mathbb Z[i]$ with $b\ne0$, in the complex field write $a/b=u+iv$. Set $m=\lfloor u+1/2\rfloor$ and $n=\lfloor v+1/2\rfloor$, so $|u-m|,|v-n|\le1/2$. Choose $q=m+in$ and $r=a-bq$. Then $q,r\in\mathbb Z[i]$ and $a=bq+r$.

> continued in proofs/imp.gaussian-integers-euclidean.en.2.md
