# 相对同调的函子性　`prop.relative-homology-functoriality`　·　说明
根 `../`

第 3 条常用于包含映射。例如 $A\subseteq B\subseteq X$ 且 $B$ 形变收缩到 $A$ 时，$H_p(X,A)\cong H_p(X,B)$，不必检查形变能否延拓到 $X$ 上。

第 2 条只要求每个时刻的 $F(\cdot,t)$ 把 $A$ 映入 $B$，不要求 $A$ 中的点在形变中保持不动。`def.relative-homotopy-maps` 要求 $F(a,t)=f(a)$；若还有 $f(A)\subseteq B$，这样的同伦满足第 2 条的条件，反之不然。例如 $A=B=X=Y=[0,1]$ 时，从恒等映射到常值映射 $0$ 的直线同伦满足第 2 条，但两个映射在 $A$ 上不相等。
