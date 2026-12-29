# 先取拓扑不交并，再作 Stone–Čech 反射
`imp.coproduct-chaus` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `def.product` 积 / 余积 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.coproduct-chaus` 紧 Hausdorff 空间的余积

若 $S_a$ 非空，取 $s\in S_a$。在 $S_a$ 上取恒等映射，在其余分支上取常值 $s$，所得连续映射 $X\to S_a$ 延拓为 $r_a:\beta X\to S_a$。它在 $e_X(S_a)$ 上的限制是 $e_X|_{S_a}$ 的逆，所以 $S_a$ 同胚于 $U_a$。当 $a\ne b$ 时，开集 $U_a\cap U_b$ 与稠密集 $e_X(X)$ 不相交，因为 $S_a\cap S_b=\emptyset$，故 $U_a\cap U_b=\emptyset$。这些 $U_a$ 的并等于 $e_X(X)$，因而稠密。倘若它等于 $\beta X$，则无限多个两两不交的非空开集覆盖了紧空间 $\beta X$，却没有有限子覆盖，矛盾。

> 续见 proofs/imp.coproduct-chaus.5.md
