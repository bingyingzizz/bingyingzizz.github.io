# L'Hôpital 法则　`thm.lhopital`
L'Hôpital 法则（不定式极限）
layer 31 · 定理 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=thm.lhopital)　·　[节点索引](../index.md)

设 $x_0\in\mathbb R$，在 $x_0$ 的某个单侧去心邻域中，实值函数 $f,g$ 可导且 $g'$ 处处非零。以下极限均从这一侧取。若 $f,g$ 均趋于零，或 $|g|$ 趋于正无穷，且导数之比的极限 $L$ 存在（允许正负无穷），则

$$\lim_{x\to x_0}\frac{f(x)}{g(x)}=L=\lim_{x\to x_0}\frac{f'(x)}{g'(x)}.$$

两侧分别满足条件且所得极限相同，就得到双侧结论。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.lhopital.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.lhopital.4.md)

refs: W. Rudin, Principles of Mathematical Analysis, 3rd ed., Theorem 5.13（原书允许无穷端点。此处限于有限端点，用分母的绝对值统一两种无穷情形）

> 说明见 `notes/thm.lhopital.md`

引用：`thm.lhopital`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
