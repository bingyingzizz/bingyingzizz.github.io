# imp.koszul-regular-resolution · implication · draft translation

For the empty sequence the augmentation is the identity. For the first $i-1$ elements, take their Koszul complex $K'$; after adjoining one generator write exterior products containing $e_i$ in the form $e_i\wedge x$. The degree $j$ term corresponds via $e_i\wedge x+y$ to $(x,y)\in K'^{j+1}\oplus K'^j$; its differential is $d(e_i\wedge x+y)=s_i x-e_i\wedge dx+dy$, corresponding to $(x,y)\mapsto(-dx,s_i x+dy)$, so multiplication by $s_i:K'\to K'$ has precisely this `def.mapping-cone`. By the long exact sequence of `cor.cohomology-cohomological-functor`, if $K'$ has cohomology $R/(s_1,\ldots,s_{i-1})$ only in degree zero, the new complex has in degree $-1$ the kernel of $s_i$ on that quotient, in

> continued in proofs/imp.koszul-regular-resolution.en.3.md
