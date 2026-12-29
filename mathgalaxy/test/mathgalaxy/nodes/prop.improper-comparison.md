# 反常积分的比较判敛　`prop.improper-comparison`
比较判别法与绝对收敛
layer 29 · 命题 · Riemann 积分 · 数学分析
[在星图里打开](../#n=prop.improper-comparison)　·　[节点索引](../index.md)

设 $f$ 在避开反常端点的每个闭区间上 Riemann 可积。若有多个反常端点，分段后分别检验。

- **比较判据**：设 $g$ 也在这样的闭区间上可积，且在每个反常端点附近都有 $|f(x)| \le g(x)$。若 $\int g$ 收敛，则 $\int f$ 收敛。
- **绝对收敛**：若 $\int |f|$ 收敛，则 $\int f$ 收敛。
- **非负情形**：若 $f\ge0$，则 $\int f$ 收敛当且仅当所有截断积分的上确界有限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.improper-comparison.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.improper-comparison.4.md)

refs: J. Lebl, Basic Analysis I, v6.3, 5.5.5

> 说明见 `notes/prop.improper-comparison.md`

引用：`prop.improper-comparison`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
