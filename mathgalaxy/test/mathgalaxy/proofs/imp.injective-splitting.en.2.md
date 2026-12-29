# imp.injective-splitting · implication · draft translation

If $I$ is injective, extending $1_I$ along a given monomorphism $I\hookrightarrow M$ gives a retraction. Conversely, suppose every monomorphism with source $I$ admits a retraction. Given a monomorphism $i:A\to B$ and $f:A\to I$, form the pushout
$$P=(I\oplus B)/\{(f(a),-i(a)):a\in A\}.$$
If $(x,0)$ equals some $(f(a),-i(a))$, then $i(a)=0$. By monicity $a=0$ and hence $x=0$. Thus $I\to P$ is monic and by hypothesis has a retraction $r:P\to I$. The pushout relation shows that the composite of $r$ and $B\to P$ extends $f$, proving injectivity. Conditions 2 and 3 are equivalent because any monomorphism can be completed to the short exact sequence of its cokernel; `prop.split-exact-biproduct` says that the sequence spli

> continued in proofs/imp.injective-splitting.en.3.md
