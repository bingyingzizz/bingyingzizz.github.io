# Poisson 括号与守恒量　`prop.poisson-conservation`
沿 Hamilton 轨道的守恒判据
layer 45 · 命题 · 辛流形与 Hamilton 力学 · 微分几何
[在星图里打开](../#n=prop.poisson-conservation)　·　[节点索引](../index.md)

设 $f$ 为辛流形上的光滑函数。对自治 Hamilton 函数 $H$，沿 $X_H$ 的任一积分曲线 $\gamma$ 有
$$\frac{\mathrm d}{\mathrm dt}f(\gamma(t))=\{f,H\}(\gamma(t)).$$
故 $f$ 在所有这些轨道上守恒当且仅当 $\{f,H\}=0$。特别地，反对称性保证 $H$ 自身守恒。若 $X_f$ 生成保持 $H$ 的局部对称，则 $X_f(H)=\{H,f\}=0$，也就得到 $f$ 守恒。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.poisson-conservation.2.md)

refs: McDuff–Salamon, Introduction to Symplectic Topology, 3rd ed., §3.1, pp. 97–100；Ana Cannas da Silva, Lectures on Symplectic Geometry, Theorem 18.9

引用：`prop.poisson-conservation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
