# imp.condensation-sheaf · implication · draft translation

**Sheaf condition.** Suppose a finite family $(p_i:S_i\to S)_{i\in I}$ is jointly surjective and $u_i\in C(S_i,X)$ agree on each $S_i\times_SS_j$. By `prop.coproduct-chaus`, $T=\coprod_iS_i$ is compact Hausdorff. The maps $u_i$ glue to a continuous map $u:T\to X$, and the maps $p_i$ combine into a continuous surjection $p:T\to S$. Compatibility says that $p(t)=p(t')$ implies $u(t)=u(t')$. Hence there is a unique function $v:S\to X$ satisfying $vp=u$. By `prop.chaus-quotient-equiv`, $p$ is a quotient map, and by `prop.quotient-continuity`, $v$ is continuous. Thus $v$ uniquely glues the compatible family. The empty family covers only the empty space, and $C(\emptyset,X)$ is a singleton, so this case al

> continued in proofs/imp.condensation-sheaf.en.3.md
