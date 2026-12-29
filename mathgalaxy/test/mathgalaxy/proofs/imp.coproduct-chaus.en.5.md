# imp.coproduct-chaus · implication · draft translation

**Free summands.** Suppose $S_a$ is free on the discrete space $I_a$ and give $I=\bigsqcup_{a\in A}I_a$ the discrete topology as well. Glue the maps $I_a\to S_a\to\beta X$ into $j:I\to\beta X$. Write $Z^I$ for the set of all functions from $I$ to $Z$. The universal property of coproducts gives
$$\operatorname{Hom}_{\mathbf{CHaus}}(\beta X,Z)\cong\prod_{a\in A}\operatorname{Hom}_{\mathbf{CHaus}}(S_a,Z).$$
Then by `prop.free-chaus-universal` restrict each continuous map on a summand to its basis, yielding
$$\prod_{a\in A}\operatorname{Hom}_{\mathbf{CHaus}}(S_a,Z)\cong\prod_{a\in A}Z^{I_a}\cong Z^I.$$
The composite is exactly $f\mapsto f\circ j$, so every function $I\to Z$ extends uniquely alo

> continued in proofs/imp.coproduct-chaus.en.6.md
