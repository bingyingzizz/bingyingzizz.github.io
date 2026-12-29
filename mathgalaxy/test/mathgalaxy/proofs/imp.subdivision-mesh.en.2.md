# imp.subdivision-mesh · implication · draft translation

**Cover and uniqueness.** Let positive barycentric coordinates in order be $t_1\ge\cdots\ge t_k>0$, and put $t_{k+1}=0$. Let the face spanned by the first $i$ vertices be $F_i$. Its barycenter is $b_i$. Then
$$x=\sum_{i=1}^k i(t_i-t_{i+1})b_i.$$
Coefficients are nonnegative and sum to one, and coordinate $j$ is $\sum_{i\ge j}(t_i-t_{i+1})=t_j$. Coefficients between tied coordinates vanish. Conversely, in a positive convex combination of barycenters of nested faces, vertices entering earlier have larger coordinates; those entering together have equal coordinates. Thus faces with positive coefficients are exactly the upper level sets of coordinate layers, and coefficients are uniquely determined by the formula. P

> continued in proofs/imp.subdivision-mesh.en.3.md
