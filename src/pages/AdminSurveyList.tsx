// src/pages/AdminSurveyList.tsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

type SurveyItem = {
  _id: string;
  createdAt?: string;
  name?: string;
  whatsapp?: string;
  brokerId?: string;
  company?: string;
  role?: string;
  aum?: string;
  needs?: string[];
  timeline?: string;
  source?: string;
  note?: string;
  requiredFields?: {
    name?: string;
    whatsapp?: string;
    brokerId?: string;
  };
};

type SurveyListResponse = {
  items: SurveyItem[];
  total: number;
  page: number;
  pageSize: number;
};

const AdminSurveyList: React.FC = () => {
  const [data, setData] = useState<SurveyItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [loading, setLoading] = useState(false);

  const [keyword, setKeyword] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [deleteDialog, setDeleteDialog] = useState<{ isOpen: boolean; item: SurveyItem | null }>({ 
    isOpen: false, 
    item: null 
  });
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  const fetchData = async (pageNum = 1) => {
    try {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams();
      params.set("page", String(pageNum));
      params.set("pageSize", String(pageSize));
      if (keyword.trim()) params.set("keyword", keyword.trim());
      if (fromDate) params.set("from", fromDate);
      if (toDate) params.set("to", toDate);

      const token = localStorage.getItem("adminToken");
      const apiUrl = `/api/admin/surveys?${params.toString()}`;
      console.log('请求API地址:', apiUrl);
      console.log('使用token:', token ? '已存在' : '不存在');
      
      const res = await fetch(apiUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      console.log('API响应状态:', res.status, res.statusText);
      
      if (res.status === 401) {
        // 未授权，跳转到登录页
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminInfo");
        navigate("/admin/login");
        return;
      }
      
      if (!res.ok) throw new Error("加载失败");

      const json: SurveyListResponse = await res.json();
      console.log('接收到的数据:', json);
      console.log('数据项示例:', json.items?.[0]);
      setData(json.items || []);
      setTotal(json.total || 0);
      setPage(json.page || pageNum);
    } catch (err) {
      console.error('问卷数据加载错误:', err);
      let errorMsg = "加载问卷数据失败，请稍后重试。";
      if (err instanceof Error) {
        errorMsg += ` (${err.message})`;
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log('AdminSurveyList组件加载，开始获取数据...');
    const token = localStorage.getItem("adminToken");
    console.log('当前token状态:', token ? '已存在' : '不存在');
    if (!token) {
      console.log('没有token，跳转到登录页');
      navigate("/admin/login");
      return;
    }
    fetchData(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const handleSearch = () => {
    fetchData(1);
  };

  const handleReset = () => {
    setKeyword("");
    setFromDate("");
    setToDate("");
    fetchData(1);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");
    toast.success("已退出登录");
    navigate("/admin/login");
  };

  const handleDeleteClick = (item: SurveyItem) => {
    setDeleteDialog({ isOpen: true, item });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteDialog.item) return;
    
    setDeleting(true);
    try {
      const token = localStorage.getItem("adminToken");
      console.log('删除问卷 - Token:', token);
      console.log('删除问卷 - Item ID:', deleteDialog.item._id);
      
      if (!token) {
        toast.error('未登录或登录已过期，请重新登录');
        navigate('/admin/login');
        return;
      }
      
      if (!deleteDialog.item._id) {
        toast.error('问卷ID无效');
        return;
      }
      
      const response = await fetch(`/api/admin/surveys/${deleteDialog.item._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      console.log('删除问卷 - 响应数据:', data);

      if (data.success) {
        toast.success('问卷删除成功');
        // 重新加载数据
        fetchData(page);
      } else {
        toast.error(data.error || '删除失败');
      }
    } catch (error) {
      console.error('删除问卷错误:', error);
      toast.error('删除问卷失败');
    } finally {
      setDeleting(false);
      setDeleteDialog({ isOpen: false, item: null });
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialog({ isOpen: false, item: null });
  };

  const handleExport = async () => {
    try {
      const params = new URLSearchParams();
      if (keyword.trim()) params.set("keyword", keyword.trim());
      if (fromDate) params.set("from", fromDate);
      if (toDate) params.set("to", toDate);

      const token = localStorage.getItem("adminToken");
      const res = await fetch(`/api/admin/export?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (res.status === 401) {
        // 未授权，跳转到登录页
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminInfo");
        navigate("/admin/login");
        return;
      }
      
      if (!res.ok) throw new Error("导出失败");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ecim_survey_${Date.now()}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      setError("导出失败，请稍后重试。");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 px-4 py-6">
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-1">
              ECIM S.A. · Internal Use Only
            </div>
            <h1 className="text-2xl font-semibold mb-1">问卷结果列表</h1>
            <p className="text-xs text-slate-400">
              仅限内部合规、销售与风控团队使用，请勿对外传播。支持按日期、关键字筛选，并导出 CSV。
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleExport}
              className="inline-flex items-center justify-center rounded-full bg-amber-500 hover:bg-amber-400 px-4 py-2 text-sm font-medium text-slate-900 shadow-lg shadow-amber-500/30 transition"
            >
              导出当前筛选结果（CSV）
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center rounded-full border border-slate-600 px-4 py-2 text-sm text-slate-100 hover:bg-slate-800/80 transition"
            >
              退出登录
            </button>
          </div>
        </div>

        {/* 筛选区域 */}
        <div className="mb-5 bg-slate-900/80 border border-slate-700 rounded-2xl p-4 flex flex-col md:flex-row md:items-end gap-3">
          <div className="flex-1">
            <label className="block text-xs font-medium mb-1">
              关键字（姓名 / 公司 / WhatsApp / 经纪人 ID）
            </label>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full rounded-lg bg-slate-950/60 border border-slate-700 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
              placeholder="例如：Alejandro / +52 / BRK-001"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">开始日期</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="rounded-lg bg-slate-950/60 border border-slate-700 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">结束日期</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="rounded-lg bg-slate-950/60 border border-slate-700 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/70"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleSearch}
              className="mt-4 md:mt-0 inline-flex items-center justify-center rounded-full bg-slate-100 text-slate-900 px-4 py-1.5 text-sm font-medium hover:bg-white/90"
            >
              查询
            </button>
            <button
              onClick={handleReset}
              className="mt-4 md:mt-0 inline-flex items-center justify-center rounded-full border border-slate-600 px-4 py-1.5 text-sm text-slate-100 hover:bg-slate-800/80"
            >
              重置
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 text-sm rounded-lg px-3 py-2 bg-rose-900/60 text-rose-100 border border-rose-600/60">
            {error}
          </div>
        )}

        {/* 列表表格 */}
        <div className="bg-slate-900/80 border border-slate-700 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-900/90 border-b border-slate-700">
                <tr>
                  <th className="px-3 py-2 text-left font-medium text-slate-300 whitespace-nowrap">
                    提交时间
                  </th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300 whitespace-nowrap">
                    姓名
                  </th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300 whitespace-nowrap">
                    WhatsApp
                  </th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300 whitespace-nowrap">
                    经纪人 ID
                  </th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300 whitespace-nowrap">
                    公司 / 角色
                  </th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300 whitespace-nowrap">
                    AUM
                  </th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300 whitespace-nowrap">
                    主要需求
                  </th>
                  <th className="px-3 py-2 text-left font-medium text-slate-300 whitespace-nowrap">
                    来源
                  </th>
                  <th className="px-3 py-2 text-center font-medium text-slate-300 whitespace-nowrap">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="px-3 py-6 text-center text-slate-400"
                    >
                      正在加载…
                    </td>
                  </tr>
                ) : data.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="px-3 py-6 text-center text-slate-400"
                    >
                      暂无数据
                    </td>
                  </tr>
                ) : (
                  data.map((item) => {
                    const created = item.createdAt
                      ? new Date(item.createdAt)
                      : null;
                    const createdStr = created
                      ? created.toLocaleString()
                      : "-";

                    return (
                      <tr
                        key={item._id}
                        className="border-t border-slate-800/80 hover:bg-slate-900/70"
                      >
                        <td className="px-3 py-2 align-top whitespace-nowrap text-xs text-slate-300">
                          {createdStr}
                        </td>
                        <td className="px-3 py-2 align-top whitespace-nowrap">
                          <div className="font-medium text-slate-50">
                            {item.name || "-"}
                          </div>
                          {item.note && (
                            <div className="mt-0.5 text-[11px] text-slate-400 line-clamp-2 max-w-[200px]">
                              {item.note}
                            </div>
                          )}
                        </td>
                        <td className="px-3 py-2 align-top whitespace-nowrap text-xs">
                          {item.whatsapp || "-"}
                        </td>
                        <td className="px-3 py-2 align-top whitespace-nowrap text-xs">
                          {item.brokerId || "-"}
                        </td>
                        <td className="px-3 py-2 align-top text-xs">
                          <div>{item.company || "-"}</div>
                          <div className="text-[11px] text-slate-400">
                            {item.role || ""}
                          </div>
                        </td>
                        <td className="px-3 py-2 align-top whitespace-nowrap text-xs">
                          {item.aum || "-"}
                        </td>
                        <td className="px-3 py-2 align-top text-xs">
                          {(item.needs || []).length > 0 ? (
                            <div className="flex flex-wrap gap-1 max-w-[260px]">
                              {item.needs!.map((n) => (
                                <span
                                  key={n}
                                  className="px-2 py-0.5 rounded-full bg-slate-800 text-[11px] text-slate-100"
                                >
                                  {n}
                                </span>
                              ))}
                            </div>
                          ) : (
                            "-"
                          )}
                        </td>
                        <td className="px-3 py-2 align-top whitespace-nowrap text-xs">
                          {item.brokerId || "-"}
                        </td>
                        <td className="px-3 py-2 align-top text-xs">
                          <div>{item.company || "-"}</div>
                          <div className="text-[11px] text-slate-400">
                            {item.role || ""}
                          </div>
                        </td>
                        <td className="px-3 py-2 align-top whitespace-nowrap text-xs">
                          {item.aum || "-"}
                        </td>
                        <td className="px-3 py-2 align-top text-xs">
                          {(item.needs || []).length > 0 ? (
                            <div className="flex flex-wrap gap-1 max-w-[260px]">
                              {item.needs!.map((n) => (
                                <span
                                  key={n}
                                  className="px-2 py-0.5 rounded-full bg-slate-800 text-[11px] text-slate-100"
                                >
                                  {n}
                                </span>
                              ))}
                            </div>
                          ) : (
                            "-"
                          )}
                        </td>
                        <td className="px-3 py-2 align-top whitespace-nowrap text-xs text-slate-300">
                          {item.source || "-"}
                        </td>
                        <td className="px-3 py-2 align-top text-center">
                          <button
                            onClick={() => handleDeleteClick(item)}
                            className="inline-flex items-center justify-center p-1.5 rounded-full text-rose-400 hover:bg-rose-900/60 hover:text-rose-300 transition-colors"
                            title="删除问卷"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* 分页 */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-800 text-xs text-slate-400">
            <div>
              共 {total} 条 · 第 {page} / {totalPages} 页
            </div>
            <div className="flex gap-2">
              <button
                disabled={page <= 1 || loading}
                onClick={() => {
                  const newPage = Math.max(1, page - 1);
                  fetchData(newPage);
                }}
                className="px-3 py-1 rounded-full border border-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-800/80"
              >
                上一页
              </button>
              <button
                disabled={page >= totalPages || loading}
                onClick={() => {
                  const newPage = Math.min(totalPages, page + 1);
                  fetchData(newPage);
                }}
                className="px-3 py-1 rounded-full border border-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-800/80"
              >
                下一页
              </button>
            </div>
          </div>
        </div>

        <div className="mt-3 text-[10px] text-slate-500">
          内部提示：请注意遵守 CNBV 与当地数据保护法规，导出的 CSV 文件请妥善保管。
        </div>

        {/* 删除确认对话框 */}
        {deleteDialog.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full mx-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-rose-900/30 flex items-center justify-center">
                  <Trash2 className="h-5 w-5 text-rose-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">确认删除</h3>
                  <p className="text-sm text-slate-400">此操作无法撤销</p>
                </div>
              </div>
              
              <div className="mb-6">
                <p className="text-sm text-slate-300 mb-2">
                  您确定要删除这条问卷记录吗？
                </p>
                {deleteDialog.item && (
                  <div className="bg-slate-800/50 rounded-lg p-3 text-sm">
                    <p><span className="text-slate-400">姓名：</span>{deleteDialog.item.name || '未知'}</p>
                    <p><span className="text-slate-400">WhatsApp：</span>{deleteDialog.item.whatsapp || '未知'}</p>
                    <p><span className="text-slate-400">提交时间：</span>{deleteDialog.item.createdAt ? new Date(deleteDialog.item.createdAt).toLocaleString() : '未知'}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={handleDeleteCancel}
                  disabled={deleting}
                  className="px-4 py-2 rounded-full border border-slate-600 text-slate-300 hover:bg-slate-800/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  disabled={deleting}
                  className="px-4 py-2 rounded-full bg-rose-600 text-white hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                >
                  {deleting && (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  )}
                  {deleting ? '删除中...' : '确认删除'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSurveyList;