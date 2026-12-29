# imp.ac-measure · implication · draft translation

$$
|\mu|(U)\le\varepsilon.
$$

Here for each component $(a_j,b_j)$, since both endpoint masses for total variation are zero, $|\mu|((a_j,b_j))=|\mu|((a_j,b_j])$. Also use $|\mu|=\mu_{T_F}$, where $T_F$ is the total variation function of $F$. By `prop.variation-additive`, its increment over a half-open interval is precisely the supremum of variation sums of partitions between the endpoints. Thus the partition estimate above indeed controls the total variation measure.

Now for a Borel set $B$ satisfying $m(B)=0$, choose an open set $U\supset B$ such that $m(U)<\delta$ (outer regularity of Lebesgue measure). Then

$$
|\mu|(B)\le|\mu|(U)\le\varepsilon.
$$

> continued in proofs/imp.ac-measure.en.7.md
