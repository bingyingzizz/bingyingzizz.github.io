# 用光滑扭转公式证明保紧性，再由伴随构造迹
`imp.poincare-solid` · 推出 · strong 边 · 根 `../`

`thm.smooth-duality` 光滑映射的对偶复形 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.f-shriek-base-change` 例外拉回的扭转与基变换 → `thm.poincare-solid` 固态 Serre 对偶

$B\in D(R_\blacksquare)$ 测试时，先用内部 Hom 的张量伴随，将 $B\otimes^Lf_!C$ 识别为 $f_!(f^*B\otimes^LC)$，再用 $f_!\dashv f^!$ 及 $f^*\dashv f_*$。由 Yoneda 引理得到 $f_*\underline{\operatorname{RHom}}_X(C,\omega_{X/R}[d])\simeq\underline{\operatorname{RHom}}_R(f_!C,R)$。

> 此证明引用 Scholze 第十一讲第 72–74 页的六函子合成律与投影公式，见定义 11.3 后一段。紧支撑推前的存在性另见相应定理。
