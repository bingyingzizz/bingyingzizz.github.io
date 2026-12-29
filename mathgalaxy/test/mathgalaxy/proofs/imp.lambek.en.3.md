# imp.lambek · implication · draft translation

**Submodules of free modules.** Induct on $n$ to prove that for every $L\subseteq R^n$ the map $T(L)\to T(R^n)$ is injective. The case $n=1$ is proved above. Let $I$ be the image under projection onto the last coordinate and put $K=L\cap R^{n-1}$. If $z\in T(L)$ vanishes in $T(R^n)$, its image in $T(I)$ is zero by the ideal case. For $0\to K\to L\to I\to0$, applying `prop.tensor-right-exact` gives a preimage $y\in T(K)$. Since $R^{n-1}\hookrightarrow R^n$ splits, $y$ also vanishes in $T(R^{n-1})$, so induction gives $y=0$. As usual in the module category, regard right modules as left modules over the opposite ring. For an arbitrary free module $P$, fix a right basis. A tensor involves only finitely many vectors, whose supports lie in a fi

> continued in proofs/imp.lambek.en.4.md
