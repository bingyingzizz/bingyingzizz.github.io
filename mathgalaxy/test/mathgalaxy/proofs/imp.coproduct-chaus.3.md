# 先取拓扑不交并，再作 Stone–Čech 反射
`imp.coproduct-chaus` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `def.product` 积 / 余积 + `prop.chaus-reflective` 紧 Hausdorff 空间的反射 + `prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `prop.coproduct-chaus` 紧 Hausdorff 空间的余积

**无限多个分支非空。** 非空分支组成 $X$ 的开覆盖，它没有有限子覆盖，故 $X$ 不紧。固定指标 $a$。$S_a$ 的特征函数在 $X$ 上连续，因而延拓为 $\chi_a:\beta X\to\{0,1\}$。令 $U_a=\chi_a^{-1}(1)$，它是闭开集，且 $U_a\cap e_X(X)=e_X(S_a)$。由于 $e_X(X)$ 稠密而 $U_a$ 开，$e_X(S_a)$ 在 $U_a$ 中稠密。另一方面，$S_a$ 紧，对 $e_X|_{S_a}$ 用 `prop.compact-hausdorff-closed-map`，$e_X(S_a)$ 在 $\beta X$ 中闭。所以 $U_a=e_X(S_a)$。

> 续见 proofs/imp.coproduct-chaus.4.md
