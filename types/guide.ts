export interface Recommendation {
  name: string;
  feature: string;
  image_url: string;
}

export interface GuideData {
  tip_message: string;
  recommendations: Recommendation[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}
