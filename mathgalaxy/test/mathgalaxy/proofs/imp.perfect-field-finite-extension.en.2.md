# imp.perfect-field-finite-extension · implication · reviewed translation

Write $\sigma(x)=x^p$. By `prop.perfect-positive-char-criterion` this map is surjective on $F$. The extension field $E$ also has characteristic $p$, so by `prop.frobenius-endomorphism` the map is an injective ring homomorphism on $E$. For $E/F$ choose a basis $v_1,\ldots,v_n$. Suppose $\sum_i d_i\sigma(v_i)=0$ with $d_i\in F$. Write $d_i=\sigma(c_i)$ with $c_i\in F$. Then $\sigma(\sum_i c_iv_i)=0$, so each $c_i=0$ and hence each $d_i=0$. By `thm.steinitz` these $n$ linearly independent images can replace every vector in the original basis and still span $E$. The image field contains $F$ and these vectors and therefore equals $E$. Applying the same criterion to $E$ shows that 

> continued in proofs/imp.perfect-field-finite-extension.en.3.md
