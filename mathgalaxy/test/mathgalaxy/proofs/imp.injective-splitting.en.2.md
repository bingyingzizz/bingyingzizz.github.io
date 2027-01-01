# imp.injective-splitting · implication · draft translation

If $I$ is injective, then for a given monomorphism $I\hookrightarrow M$, extending $1_I$ gives a retraction. Conversely, suppose every monomorphism with source $I$ has a retraction. Given a monomorphism $i:A\to B$ and $f:A\to I$, construct the pushout
$$P=(I\oplus B)/\{(f(a),-i(a)):a\in A\}.$$
If $(x,0)$ equals some $(f(a),-i(a))$, then $i(a)=0$, so $a=0$ by monicity, and then $x=0$. Hence $I\to P$ is monic, and by hypothesis we take a retraction $r:P\to I$. The pushout relation shows that the composite of $r$ with $B\to P$ extends $f$, which is injectivity. Conditions 2 and 3 are equivalent because any monomorphism can be completed to a short exact sequence with its cokernel, and `prop.split-exact-biproduct` shows 

> continued in proofs/imp.injective-splitting.en.3.md
