# imp.boolean-stone · implication · draft translation

**Isomorphism on the space side.** Let $S$ be a Stone space. The map $s\mapsto(C\mapsto 1_C(s))$ goes from $S$ to $\operatorname{Spec}\operatorname{Clopen}(S)$; the preimage of $D(C)$ is $C$, so it is continuous. For distinct points $s,t$ refine the open cover $\{S\setminus\{s\},S\setminus\{t\}\}$ by clopen sets according to `prop.stone-clopen-refinement`. The piece containing $s$ excludes $t$, showing injectivity. Given a unital character $\chi$, the clopen sets valued one are closed under finite intersection and are nonempty. By `prop.compact-fip` they have a common point $s$. If $\chi(C)=0$, the complement $S\setminus C$ has value one, so $s\notin C$. Hence evaluation at $s$ is exactly $\chi$, proving surjectivi

> continued in proofs/imp.boolean-stone.en.7.md
