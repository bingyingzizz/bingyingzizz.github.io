# 数学星图 · 记号对照表

全图数学记号的写法。同一星团内一个符号只有一个含义；跨星团同名不同义在表里注明。

### 逻辑与集合

- `\forall` ∀　**全称量词**
- `\exists` ∃　**存在量词**
- `\exists!` ∃!　**唯一存在**
- `\neg` ¬　**否定（对象语言）**
- `\wedge` ∧　**合取（对象语言）**
- `\vee` ∨　**析取（对象语言）**
- `\to` →　**蕴含（对象语言）/ 趋于 / 映射**
- `\leftrightarrow` ↔　**等价（对象语言）** — 只用于公理 / 公式内部
- `\implies` ⟹　**推出（元语言）** — 范畴论里同一字形也当**自然变换**用（$F \implies G$）：夹在两个函子之间就是变换，不是推出。
- `\iff` ⟺　**当且仅当（元语言）**
- `\Longleftarrow` ⟸　**反向证明的方向标记（配 `$(\implies)$`）**
- `\langle \mathbb{N}, \le \rangle` ⟨ℕ,≤⟩　**「集合 + 结构」的配对写法**
- `\models` ⊨　**满足**
- `\vdash` ⊢　**可证明**
- `\in` ∈　**属于**
- `\notin` ∉　**不属于**
- `\subseteq` ⊆　**包含（允许相等）**
- `\subset` ⊂　**真包含（不含相等）**
- `\supseteq` ⊇　**反向包含（允许相等）**
- `\supset` ⊃　**反向真包含**
- `\cup` ∪　**二元并**
- `\cap` ∩　**二元交**
- `\setminus` ∖　**差集**
- `A^{c}` Aᶜ　**补集（相对全集 $X$）**
- `\bigcup` ⋃　**族的并**
- `\bigcap` ⋂　**族的交**
- `\bigsqcup` ⨆　**可数不交并**
- `\emptyset` ∅　**空集**
- `\mathcal{P}(X)` 𝒫(X)　**幂集** — `2^{X}` 只用于基数幂 / 函数集
- `\{ a, b \}` {a,b}　**集合**
- `(a, b)` (a,b)　**有序对**
- `A / \sim` A/~　**商集**
- `[a]` [a]　**等价类**
- `\sim` ∼　**等价关系 / 等价**
- `\times` ×　**笛卡尔积 / 乘积**
- `\{ x : \ldots \}`　**集合描述**
- `\rightrightarrows` ⇉　**一致收敛**
- `\hookrightarrow` ↪　**单射 / 嵌入** — 两种意思都在用：集合论里读「单射」，范畴论里读「**嵌入**」（子范畴进大范畴、Yoneda 嵌入、切片范畴的嵌入）。
- `\upharpoonright` ↾　**限制 $f \upharpoonright A$**

### 序、基数与序数

- `\preceq` ⪯　**一般偏序关系（抽象偏序集上的）** — 抽象偏序集上的序
- `\sqsubseteq` ⊑　**第二个偏序集上的序** — 只在对举两个偏序集时用
- `\prec` ≺　**严格关系**
- `\le` ≤　**序 / 大小**
- `\ge` ≥　**反向序**
- `\ne` ≠　**不等**
- `\sup S` sup S　**上确界**
- `\inf S` inf S　**下确界**
- `(P, \preceq)`　**偏序集**
- `(W, \preceq)`　**良序集**
- `(\alpha, \in)`　**序数（用属于关系排序）**
- `\mathrm{On}` On　**序数全体**
- `\operatorname{ot}(W)` ot(W)　**良序集的序型**
- `\omega` ω　**最小无限序数**
- `V_{\alpha}` V_α　**累积层级**
- `\aleph(X)` ℵ(X)　**Hartogs 数（$X$ 的）** — 与 $\aleph_0$ 同族，靠有没有参数区分
- `\aleph_0` ℵ₀　**可数无穷的基数**
- `\#A` #A　**集合的势（基数）** — 一律写 `\#A`（见 R13）；`$|A|$` 不用在基数语境
- `|G|` |G|　**群的阶 / 绝对值 / 范数** — 与 `\#A` 是同一件事的另一种写法：具体对象的「大小」仍用 `|·|`

### 数系与分析基础

- `\mathbb{N}` ℕ　**自然数**
- `\mathbb{Z}` ℤ　**整数**
- `\mathbb{Q}` ℚ　**有理数**
- `\mathbb{R}` ℝ　**实数**
- `\mathbb{C}` ℂ　**复数**
- `\overline{\mathbb{R}}` ℝ̄　**扩充实数 $[ -\infty, +\infty ]$**
- `\mathbb{R}^{n}` ℝⁿ　**n 维欧氏空间**
- `(a, b]`　**半开区间（左开右闭）**
- `\varepsilon` ε　**正数 / ε–δ 里的 ε**
- `\delta` δ　**小量 / 增量**
- `|x|` |x|　**绝对值**
- `\|f\|_p` ‖f‖ₚ　**L^p 范数**
- `\lim_{n \to \infty}`　**数列极限**
- `\liminf` lim inf　**下极限**
- `\limsup` lim sup　**上极限**
- `\sum_{j=1}^{\infty}` Σ　**级数**
- `\prod` ∏　**乘积**
- `\mapsto` ↦　**映射到（$x \mapsto f(x)$）**
- `\cdot` ·　**乘法点**
- `\operatorname{Re}` Re　**实部**
- `\operatorname{Im}` Im　**虚部**
- `\bar{z}` z̄　**共轭**
- `f_n \uparrow f` ↑　**单调递增地趋于** — 集列同理：$E_n \uparrow X$；递减写 $\downarrow$
- `\nearrow, \searrow` ↗ ↘　**（集列 / 函数列）单调递增 / 递减**
- `\nrightarrow` ↛　**不趋于（$\int f_n = 1 \nrightarrow 0$）**
- `\dot{x}` ẋ　**对参数求一阶导数**
- `\ddot{x}` ẍ　**对参数求二阶导数**
- `\lvert{x}\rvert` |x|　**绝对值**
- `\lfloor{x}\rfloor` ⌊x⌋　**向下取整**
- `\lceil{x}\rceil` ⌈x⌉　**向上取整**
- `\binom{n}{k}` C(n,k)　**二项式系数**
- `\pmod{n}` (mod n)　**同余式末尾标明模数**
- `\bmod` mod　**取余运算**
- `\arg{z}` arg z　**复数的辐角，选定分支时注明范围**
- `\arcsin` arcsin　**反正弦**
- `\arccos` arccos　**反余弦**
- `\cot` cot　**余切**
- `\sec` sec　**正割**
- `\csc` csc　**余割**
- `\sinh` sinh　**双曲正弦**
- `\cosh` cosh　**双曲余弦**
- `\tanh` tanh　**双曲正切**
- `\asymp` ≍　**双边常数控制**
- `C \leftarrow C \cup \{ v \}` ←　**赋值：把左边更新成右边（＝「令…为…」）**

### 拓扑与度量

- `\mathcal{T}` 𝒯　**拓扑**
- `\mathcal{B}` ℬ　**拓扑的一组基**
- `\mathcal{S}` 𝒮　**子基**
- `d(x, y)`　**距离**
- `B(x, r)`　**开球 / 开圆盘：中心在前、半径在后** — 参数顺序一律 **(中心, 半径)**：$B(x, r)$、$B(x_0, \varepsilon)$、$B(z_0, R)$。⛔ 不写 $B(r, x)$（半径在前是 Folland 的写法，本图不用；构建有硬门）。复变里的开圆盘同样写 $B(z, r)$，**不写 $D(z, r)$** —— $D$ 在本图另有三个意思（见「字母约定」的 $D$ 条）。单位圆盘是一个**空间的名字**，写 $\mathbb{D}$。
- `\mathbb{D}` 𝔻　**单位圆盘 $\{\, z : |z| < 1 \,\}$** — 作为一个**有名字的空间**用（$f: \mathbb{D} \to \mathbb{D}$）；带半径的一般圆盘用 $B(z, r)$。
- `\mathring{A}` Å　**集合的内部**
- `\boxtimes` ⊠　**紧生成空间中经紧生成化的积，其他语境需说明**
- `\mathfrak{B}_X` 𝔅_X　**Borel σ-代数**

### 测度与 σ-代数

- `\mu` μ　**测度**
- `\nu` ν　**第二个测度 / 待比较的测度** — 符号测度那一支里专指符号测度
- `\mu^{*}` μ*　**外测度**
- `m^{*}` m*　**$\mathbb{R}$ 上的 Lebesgue 外测度**
- `\mu_{0}` μ₀　**预测度**
- `\rho` ρ　**预备函数 $\rho : \mathcal{E} \to [0, +\infty]$，$\rho(\emptyset) = 0$** — $\mathcal{E}$ 上用来定义外测度的预备函数
- `\mathcal{M}` ℳ　**σ-代数 / 可测集全体**
- `\mathcal{M}(\mathcal{E})` ℳ(ℰ)　**由 $\mathcal{E}$ 生成的 σ-代数**
- `\mathfrak{m}(\mathcal{E})` 𝔪(ℰ)　**由 $\mathcal{E}$ 生成的单调类** — 与 $\mathcal{M}(\mathcal{E})$ 成对
- `\mathcal{A}` 𝒜　**代数 / 集合族**
- `\mathfrak{A}` 𝔄　**代数 / 基本类** — 测度论里是代数 / 基本类；一阶逻辑里是一阶结构
- `\mathcal{E}` ℰ　**生成元集合族（「设 $\mathcal{E} \subseteq \mathcal{P}(X)$」）**
- `\mathcal{N}` 𝒩　**零集族或第二个空间的 σ-代数** — 测度的构造里是零集族；可测函数 / 乘积测度里是第二个空间的 $\sigma$ 代数
- `\mathcal{L}` ℒ　**Lebesgue σ-代数或一阶语言** — 分析里是 Lebesgue $\sigma$ 代数；一阶逻辑里是一阶语言
- `\mathcal{M} \otimes \mathcal{N}` ℳ⊗𝒩　**积 σ-代数**
- `\bigotimes_{j} \mathfrak{B}_{X_{j}}` ⨂　**可数积的 σ-代数（各坐标 σ-代数之积）** — 与 $\mathcal{M} \otimes \mathcal{N}$ 是同一个东西，$\bigotimes$ 用于多指标
- `\mu \times \nu` μ×ν　**乘积测度**
- `m` m　**$\mathbb{R}$ 上的 Lebesgue 测度**
- `\mu_{G}` μ_G　**单调函数 $G$ 诱导的 Borel 测度**
- `\text{a.e.}` a.e.　**几乎处处**
- `\nu^{+}, \nu^{-}, |\nu|`　**符号测度的正 / 负 / 全变差部分**
- `\lambda, \rho` λ, ρ　**RN 分解 $\nu = \lambda + \rho$** — RN 分解的两部分：$\lambda$ 奇异、$\rho$ 绝对连续
- `\ll` ≪　**绝对连续**
- `\perp` ⊥　**奇异 / 互相垂直**
- `\sigma` σ　**前缀：σ-环 / σ-代数 / σ-有限** — `title` 里作为术语前缀时保留 Unicode（`σ-代数`）
- `\mathfrak{B}` 𝔅　**Borel σ-代数**

### 积分与函数空间

- `\chi_{E}` χ_E　**特征函数**
- `L^{+}` L⁺　**非负可测函数全体**
- `\varphi` φ　**简单函数（$\varphi = \sum a_j \chi_{E_j}$）** — 一阶逻辑里是一阶公式
- `\psi` ψ　**与 $\varphi$ 配对的第二个函数**
- `\int \varphi \, d\mu` ∫　**积分**
- `L^{1}` L¹　**可积函数空间**
- `L^{p}, L^{q}`　**L^p 空间（$p, q$ 共轭指数）**
- `\int_a^b f` ∫　**Riemann / Lebesgue 积分** — 写成 $\int_a^b f$（不写 $dx$）时不强调变量；写成 $\int_a^b f(x)\,dx$ 时 $dx$ 前留一个细空格 `\,`。
- `U(f, P),\ L(f, P)` U／L　**（对分割的）上和 / 下和** — **只用于 Riemann 积分**：$P$ 是有限分割，$U$ 取每段的上确界、$L$ 取下确界。
- `\Delta x_i` Δxᵢ　**分割的小区间长度** — 与 $\Delta$ 的别的含义（对称差、增量）区分：带上标 $x_i$ 时专指分割点之差。
- `\omega_i` ωᵢ　**函数在第 $i$ 段上的振幅** — $\omega_i := \sup_{I_i} f - \inf_{I_i} f$。与序数里那个 $\omega$（最小无限序数）无关。
- `\|P\|` ‖P‖　**分割的模（最长小区间）** — 不是范数：这里只是「最粗的那一刀有多宽」。
- `d\nu / d\mu`　**Radon–Nikodym 导数**
- `\Phi` Φ　**连续线性泛函 $\Phi \in (L^{p})^{*}$；范畴论里作伴随的双射 $\Phi_{X,Y}$**
- `\Sigma` Σ　**有限支集简单函数全体（`analysis.lp` 局部）**
- `\partial f / \partial t`　**偏导**

### 线性代数

- `\vdots` ⋮　**矩阵里的竖省略号** — 配套：横 $\cdots$、斜 $\ddots$。⚠️ 列向量里写 `\begin{pmatrix} c_1 \\ \vdots \\ c_n \end{pmatrix}` 时中间那行的 `\\`（源码四个反斜杠）不能少。
- `\begin{pmatrix} a & b \\ c & d \end{pmatrix}` 矩阵　**矩阵的排版** — 用 `\begin{pmatrix}`（圆括号）或 `bmatrix`（方括号）；矩阵内换行写 `\\`（源码里是四个反斜杠），列用 `&` 分隔。省略号：竖 $\vdots$、横 $\cdots$、斜 $\ddots$。
- `\dim V` dim V　**向量空间的维数** — 写成算子形式 `\dim V`（KaTeX 自带 `\dim`，不加参数）。⚠️ 与「维度」的日常用法无关：这里指基的势。
- `\ker T` ker T　**线性映射的核** — 与集合论的 $ker$ 无关；线性映射的核是 $T^{-1}(0)$，是子空间。
- `\operatorname{im} T` im T　**线性映射的像** — 有参数的名字用 `\operatorname{im}`，不写 `\mathrm{im}`。
- `\operatorname{rank} T` rank T　**映射的秩（$= \dim \operatorname{im} T$）**
- `\operatorname{null} T` null T　**映射的零化度（$= \dim \ker T$）**
- `V^{\ast}` V*　**对偶空间 $\operatorname{Hom}(V, K)$** — 用 $V^{\ast}$，不用 $V'$（撇号太弱且与求导撞）。$\operatorname{Hom}$ 记全体线性映射。
- `V \oplus W` V ⊕ W　**直和** — 集合的无交并用 $\sqcup$，向量空间的直和用 $\oplus$，别混。
- `[T]_{\mathcal{B}}^{\mathcal{C}}` [T]　**线性映射在有序基下的矩阵** — 上标是到达空间的基、下标是出发空间的基。两个基一样时简写 $[T]_{\mathcal{B}}$。
- `\det A` det A　**行列式（KaTeX 自带 `\det`）**
- `\operatorname{tr} A` tr A　**迹** — KaTeX **没有** `\tr`，必须写 `\operatorname{tr}`。
- `A^{\dagger}` A†　**共轭转置** — $A^{\dagger}=\overline A^{\mathsf T}$。在标准正交基下，伴随算子 $T^{\ast}$ 的矩阵为 $[T]^{\dagger}$。Moore–Penrose 伪逆记作 $A^+$。
- `A^{\mathsf{T}}` Aᵀ　**转置** — 用 `\mathsf{T}`（无衬线），不用 $A^{t}$ 或 $A^{T}$ —— 后两个在正文里容易与指标 $T$ 混。
- `\operatorname{GL}_{n}(K)` GLₙ　**可逆矩阵群（一般线性群）** — 名词用 `\operatorname{}`；也写 `\mathrm{GL}`。
- `\operatorname{Hom}(V, W)` Hom(V,W)　**两个向量空间之间的线性映射全体**
- `\lVert{x}\rVert` ‖x‖　**范数**
- `\bigwedge^{k}V` ⋀ᵏV　**外幂**
- `\vec{v}` v⃗　**向量**
- `Hf` Hf　**极大函数**

### 排版与箭头

- `\bigl( \bigr)` （ ）　**按内容伸缩的括号** — **成对写**，别只写左边。
- `\Bigl( \Bigr)` （ ）　**按内容伸缩的括号（大一号）** — 里外两层时，外层用 `\Bigl \Bigr`、内层用 `\bigl \bigr`。
- `\scriptstyle`　**缩小一号** — 只用在交换图的 $\begin{array}$ 里给边注（如 $\downarrow\scriptstyle{f}$）压字号，正文里不用。
- `\xrightarrow{f}, \xleftarrow{g}` →f／←g　**带标签的箭头** — 交换图里把态射名字写在箭头上 / 下。
- `\bullet` •　**复形的编号（右上角）** — 复形一律写成 $K^{\bullet}$（而不是 $K^{\cdot}$）：那个 $\bullet$ 表示「这里有一族指标」。
- `\trianglelefteq` ⊴　**正规子群 $H \trianglelefteq G$** — 子群写 $H \le G$；正规子群写 $H \trianglelefteq G$（三角形 = normal）。
- `\mapsto, \longmapsto` ↦ ／ ⟼　**元素映射** — 写明「把元素送到哪儿」用 $\mapsto$；定义一条长链条（比如预层的取值）用 $\longmapsto$。
- `\downarrow, \uparrow` ↓ ↑　**竖直箭头** — 交换图里竖边的方向。
- `\varinjlim, \varprojlim` lim→／lim←　**余极限 / 极限** — 范畴论中，极限写作 $\varprojlim D$，余极限写作 $\varinjlim D$。带指标时写作 $\varprojlim_i D_i$、$\varinjlim_{(X,s)} h_{X}$。
- `A \cong B` ≅　**同构（结构相同）** — 全图最泛的关系符：群 / 环 / 模 / 拓扑空间 / 层**同构**，以及函子的**自然同构**，一律 $\cong$。⛔ 不要用 $\simeq$ 表示同构 —— 分工见下一条。
- `f \simeq g` ≃　**同伦 / 范畴等价 / 近似（一符三义）** — 靠上下文分：① 映射的**同伦** $f \simeq g$（拓扑、基本群、同伦不变性）；② 范畴或复形范畴的**等价**（$D(\mathbf{Solid})^{\omega} \simeq D^{b}(\mathbb Z)$）；③ 非正式的「近似于」。
- `a \approx b` ≈　**数值近似相等** — 只用于数值估计，不进陈述；陈述里写不等式。
- `\dashv` ⊣　**左伴随 $F \dashv G$** — 写 $F \dashv G$ 表示 $F$ 是 $G$ 的**左**伴随。箭头朝右也朝下，别写成 $\vdash$（那是有穷逻辑的可推导）。
- `\checkmark` ✓　**证毕时的对勾** — 证明里「这一步已经验完」的记号，写在**公式内部**要写 $\checkmark$，⛔ 别把 $✓$ 直接塞进 $\text{…}$ 或数学模式（KaTeX 在文本模式下没有它的字形）。整句叙述里的 $✓$ 是装饰符，可以照写。
- `\coprod, \bigoplus, \sqcup` ∐ ∐ ⊔　**余积 / 直和 / 不交并** — 集合的余积写 $\coprod$，加法群的余积写 $\bigoplus$，两个空间的不交并写 $\sqcup$。
- `\Leftarrow` ⇐　**反向推出**
- `\longleftarrow` ⟵　**向左的长箭头**
- `\rightharpoonup` ⇀　**弱收敛**
- `\underbrace{x}_{a}` ⏟　**下方大括号及说明**
- `\acute{a}` á　**尖音符**
- `\underline{E}` E̲　**常预层 / 强调** — 常预层 $\underline{E}$ 取常值 $E$。

### 范畴与同调

- `\check{H}^{n}` Čech 上同调 Ĥⁿ　**Čech 上同调** — 加帽子的 $H$：$\check{H}^{n}(X, M)$ 是 Čech 上同调，与层上同调 $H^{n}(X,M)$ 相区别。
- `\mathcal{C}` 𝒞　**一般的范畴；预层范畴写 $\widehat{\mathcal{C}}$，拓扑斯写 $\mathcal{T}$**
- `\widehat{\mathcal{C}}` Ĉ　**预层范畴 $\operatorname{Hom}(\mathcal{C}^{\mathrm{op}}, \mathbf{Set})$**
- `\mathcal{T}` 𝒯　**拓扑斯**
- `h^{X}, h_{X}` h^X／h_X　**可表示函子 / 可表示预层** — **上标记协变** $h^{X} = \operatorname{Hom}_{\mathcal{C}}(X, -)$；**下标记预层** $h_{X} = \operatorname{Hom}_{\mathcal{C}}(-, X)$。米田引理用上标，米田嵌入用下标。
- `h : \mathcal{C} \to \widehat{\mathcal{C}}` h　**米田嵌入 $X \mapsto h_{X}$**
- `\mathcal{C}/T` 𝒞/T　**预层 $T$ 的切片范畴；遗忘函子写 $j_{T}$**
- `h_{X} \downarrow T`　**逗号范畴（切片范畴就是它）**
- `\sharp` ♯　**层化 $T \mapsto T^{\sharp}$** — 写在右上角：$T^{\sharp}$ 是 $T$ 的层化。
- `\mathbf{K}(\mathcal{C})` K(C)　**复形的同伦范畴** — 上加 $+$ / $-$ / $b$ 表示下有界 / 上有界 / 有界。
- `M(f)` M(f)　**态射 $f$ 的映射锥**
- `K[k]` K[k]　**复形的 $k$-位移**
- `F^{n}M,\ \operatorname{Gr}^{n}M` F^n／Gr^n　**过滤与关联分次**
- `E^{p,q}_{r}` E^{p,q}_{r}　**谱序列的第 $r$ 页** — 上下都是多重指标：$E^{p,q}_{r}$ 读作「第 $r$ 页的 $(p,q)$ 项」。
- `\mathrm{Cond},\ \mathrm{CondAb}` Cond／CondAb　**凝聚态集 / 凝聚态阿贝尔群**
- `\bar{\mathbb{N}}` ℕ̄　**$\mathbb{N}$ 的一点紧化** — 从 $\bar{\mathbb{N}}$ 到 $X$ 的连续映射 = 「收敛序列连同指定的极限」。
- `\mathrm{AB1} \cdots \mathrm{AB6}` AB1–AB6　**Grothendieck 的正合性等级** — AB1 预阿贝尔 · AB2 阿贝尔 · AB3 有余极限 · AB4 余积正合 · AB5 滤过余极限正合 · AB6 滤过余极限与积交换。带星号的是对偶。
- `\rightleftarrows` ⇄　**拓扑斯态射的一对方向（顺像 / 逆像）** — 写 $f : \mathcal{E} \rightleftarrows \mathcal{F}$ 时，箭头**反着**的那个方向是顺像 $f_{*}$，正着的是逆像 $f^{*}$ —— 与几何方向相反是常态。
- `\widetilde{X}` X̃　**多字母上划线（层化 / 常层 / 层范畴）** — $\widetilde{E}$ 是**常层**、$\widetilde{\mathcal{C}}$ 是 site 上的**层范畴**、$\widetilde{T}$ 是预层的**层化** —— 多字母一律用 `\widetilde`（不然杠会只盖住第一个字符）。
- `\tilde{g}` g̃　**单字母上的撇（如 $\tilde f$、$\tilde g$）** — 单字母用 `\tilde`、多字母用 `\widetilde` —— 两者都对，各管各的宽度。
- `\rtimes` ⋊　**半直积，左侧为正规子群**
- `\trianglerighteq` ⊵　**右侧是左侧的正规子群**
- `\smile` ⌣　**上同调杯积**
- `\amalg` ⨿　**余积**
- `k\backslash\mathcal{C},\ \mathcal{C}/X` k∖𝒞, 𝒞/X　**余切片与切片范畴** — 斜杠在前是切片（$\mathcal{C}/X$）、反斜杠在前是余切片（$k\backslash\mathbf{Rng}$）—— 方向别写反。

### 字母约定

- `\iota` ι　**逆映射** — 群对象里的「取逆」态射 $\iota : G \to G$。手写体里 $\iota$ 与 $i$ 极像 —— 凡是在「取逆」的位置上看到 $i$，先怀疑是 $\iota$。
- `\alpha` α　**序数 / 指标** — 局部义：微分里是阈值，积分里是复相位
- `\beta` β　**序数（配 $\alpha$）**
- `\gamma` γ　**序数（配 $\alpha$、$\beta$）/ 一般函数**
- `\eta` η　**自然变换 / 自然同构（范畴论）**
- `\pi` π　**投影 $\pi_{\alpha}$**
- `\theta` θ　**角度**
- `\tau` τ　**停时 / 一般函数（罕见）**
- `D` D　**一符三义：导出范畴 / 行列式多重线性函数 / （旧）圆盘** — ① $D(\mathcal{A})$、$D^{b}(\mathrm{Coh})$：复形的导出范畴（范畴论、凝聚态；与 $\mathbf{K}(\mathcal{C})$ 配对）；② $D(v_1, \ldots, v_n)$：行列式**作为交错多重线性函数**（线性代数，见 `def.determinant`）；③ 复变里曾用 $D(z, r)$ 表示开圆盘 —— **已全库改成 $B(z, r)$**，不要再写。
- `\xi` ξ　**中值定理里那个「介于两者之间」的点** — $\xi$ 只表示**存在**，位置不可控 —— 所以中值定理只能证明结构性质，不能用来计算差。
- `\zeta` ζ　**（罕见）**
- `\mathcal{C}` 𝒞　**证明内局部：Cauchy 列全体 / 递升集合族；范畴论里作范畴**
- `\mathcal{F}` ℱ　**证明内局部：部分选择函数全体 / 生成元族**
- `\mathcal{U}, \mathcal{V}`　**证明内局部：开覆盖 / 有限子覆盖**
- `\mathcal{D}` 𝒟　**证明内局部：链的族；范畴论里作范畴**
- `\mathcal{K}` 𝒦　**证明内局部：单调类定理里的试探集族**
- `\Delta` Δ　**分析里作对称差 / 增量（局部）；范畴论里作单纯形范畴、常图函子 $\Delta X$**
- `\rightarrowtail` ↣　**单态射 / 嵌入（范畴论）**
- `h^{X}, h_{X}` h^X／h_X　**可表示函子 / 可表示预层（范畴论）** — **上标记协变** $h^{X} = \operatorname{Hom}_{\mathcal{C}}(X, -)$；**下标记预层** $h_{X} = \operatorname{Hom}_{\mathcal{C}}(-, X)$。米田引理用上标，米田嵌入用下标。
- `\Theta` Θ　**证明内局部：余极限到 $T$ 的那一个态射**
- `\Psi` Ψ　**证明内局部：与 $\Phi$ 配对的那个映射（米田引理里的逆）**
- `\Gamma(F, M)` Γ(F,M)　**截面（凝聚态里）** — 凝聚态集或凝聚态阿贝尔群 $M$ 在紧 Hausdorff 空间 $F$ 处的**截面**，就是 $M(F)$。
- `\Omega` Ω　**大写Omega，常作开集或样本空间**
- `\kappa` κ　**小写kappa，常作基数或曲率**
- `\Lambda` Λ　**大写Lambda，常作格或指标集**
- `\Pi` Π　**大写Pi，连乘另用乘积号**
- `\mathrm{ZFC}` ZFC　**公理系统名（名词 → `\mathrm{}`）**
