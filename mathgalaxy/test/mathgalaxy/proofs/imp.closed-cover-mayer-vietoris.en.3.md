# imp.closed-cover-mayer-vietoris · implication · draft translation

By `prop.closed-embedding-pushforward`, the stalk sequence at $x\in Z_{12}$ is
$$0\to F_x\xrightarrow{s\mapsto(s,s)}F_x\oplus F_x\xrightarrow{(s,t)\mapsto s-t}F_x\to0,$$
which is exact. If $x\in Z_1\setminus Z_2$ the second summand and last stalk are zero, and the sequence becomes $0\to F_x\xrightarrow{1}F_x\to0\to0$. The case $x\in Z_2\setminus Z_1$ is analogous. Since $X=Z_1\cup Z_2$ every point belongs to one of these cases. Stalks are exact, so the cohomology sheaves of the displayed sequence have zero stalks, and by `prop.sheaf-stalk-iso` they vanish. Thus the original sequence is exact.

> continued in proofs/imp.closed-cover-mayer-vietoris.en.4.md
